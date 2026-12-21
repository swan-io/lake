import { AsyncData, Option, Result } from "@bloodyowl/boxed";
import { deepEqual } from "@swan-io/lake/src/utils/object";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { match } from "ts-pattern";
import type {
  FraudReportApi,
  FraudReportApiError,
  FraudReportApiResult,
} from "../utils/fraudReport/api";
import { emptyCardAnswers } from "../utils/fraudReport/card";
import type { FraudReportDocumentGroup } from "../utils/fraudReport/documents";
import { goBackToReportStart } from "../utils/fraudReport/history";
import type { FraudReportCall } from "../utils/fraudReport/messages";
import { FraudReportClosedCase, getOpenedCase, getOpenStep } from "../utils/fraudReport/opening";
import { toFormValues } from "../utils/fraudReport/prefill";
import { FraudReportCaseRail, getCaseRail } from "../utils/fraudReport/rail";
import { getRejectionStep } from "../utils/fraudReport/rejections";
import { getReachedStep, getResumeStep } from "../utils/fraudReport/resume";
import { parseFraudReportUrlStep } from "../utils/fraudReport/routing";
import {
  FraudReportFlowStep,
  FraudReportLayoutStep,
  getDetailsSteps,
  getFlowSteps,
} from "../utils/fraudReport/stepper";
import {
  FraudReportFormValues,
  toDraftInput,
  toTransactionIds,
  toUpdateInput,
} from "../utils/fraudReport/toInput";
import { FraudReportCase, FraudReportRejection } from "../utils/fraudReport/types";
import { getVictimChange } from "../utils/fraudReport/victim";

// getCase is optional: an app that doesn't reopen saved links has no need for it
export type FraudReportFlowApi = Pick<
  FraudReportApi,
  "draft" | "update" | "submit" | "cancel" | "findDrafts"
> &
  Partial<Pick<FraudReportApi, "getCase">>;

// The transactions the report starts from, when the user opened it from one of them
export type FraudReportResumeFrom = { accountId: string; transactionIds: string[] };

// A saved link, read once at start, needs an API that can read its case. With one, the flow
// doesn't look up drafts
type FraudReportFlowSource =
  | { api: FraudReportFlowApi & Pick<FraudReportApi, "getCase">; openCase?: FraudReportOpenCase }
  | { api: FraudReportFlowApi; openCase?: undefined };

// A saved link to reopen: the account it was opened from, its case and its step segment
export type FraudReportOpenCase = {
  accountId: string;
  disputeCaseId: string;
  urlStep: string | undefined;
};

export type FraudReportOpeningFailure = FraudReportClosedCase | "LoadFailed";

export type { FraudReportFlowStep };

export type FraudReportEvent =
  | { type: "Started" }
  | { type: "StepDone"; step: Exclude<FraudReportLayoutStep, "Review" | "Submitted"> }
  | { type: "Submitted"; rail: FraudReportCaseRail }
  | { type: "Rejected"; rejection: FraudReportRejection["__typename"] };

type FlowError = FraudReportApiError<FraudReportRejection>;

type FlowFailure = { error: FlowError; call: FraudReportCall };

// The last call that failed, for the rejected step's "Try again"
type FailedCall = { step: FraudReportFlowStep; values: FraudReportFormValues };

// Who made the last move, if it changed the step: the user (Next, Previous, goTo, retry) or the
// flow on its own
export type FraudReportFlowMover = "User" | "Flow";

type State = {
  step: FraudReportFlowStep;
  // The furthest step the answers still lead to: `goTo` moves up to it, forward included
  furthestStep: FraudReportFlowStep;
  movedBy: FraudReportFlowMover;
  values: FraudReportFormValues;
  savedCase: Option<FraudReportCase>;
  savedTransactionIds: string[];
  saving: boolean;
  error: Option<FlowFailure>;
  resumable: AsyncData<Option<FraudReportCase>>;
  failedCall: Option<FailedCall>;
  uploadingGroups: FraudReportDocumentGroup[];
  // Reading the case of a saved link: not asked without one
  opening: AsyncData<Result<null, FraudReportOpeningFailure>>;
};

const initialState: State = {
  step: "Intro",
  furthestStep: "Intro",
  movedBy: "Flow",
  values: { transactions: [] },
  savedCase: Option.None(),
  savedTransactionIds: [],
  saving: false,
  error: Option.None(),
  resumable: AsyncData.NotAsked(),
  failedCall: Option.None(),
  uploadingGroups: [],
  opening: AsyncData.NotAsked(),
};

// Keeps "no lookup" and "looking" as they are, so only an offer turns into "nothing to offer"
const closeOffer = (resumable: State["resumable"]) =>
  resumable.map(() => Option.None<FraudReportCase>());

const getDraft = (state: State) => state.resumable.toOption().flatMap(draft => draft);

export const DRAFT_LOOKUP_TIMEOUT_MS = 5000;
export const CASE_READ_TIMEOUT_MS = 15000;

const isFinalStep = (step: FraudReportFlowStep) => step === "Submitted" || step === "Rejected";

// Until a saved link's case is read and opened, there's no report to move in
const isOpening = (state: State) =>
  state.opening.match({
    NotAsked: () => false,
    Loading: () => true,
    Done: result => result.isError(),
  });

const getOpeningFailure = (state: State) =>
  state.opening
    .toOption()
    .flatMap(result => result.match({ Ok: () => Option.None(), Error: Option.Some }))
    .toUndefined();

const getErrorChange = (
  state: State,
  values: FraudReportFormValues,
  error: FlowError,
  call: FraudReportCall,
  canReportForOthers: boolean,
): Pick<State, "step" | "error"> => {
  const step = match(error)
    .returnType<FraudReportFlowStep>()
    .with({ kind: "rejection" }, ({ rejection }) =>
      getRejectionStep(rejection, {
        detailsSteps: getDetailsSteps(values),
        selectedTransactionIds: toTransactionIds(values),
        canReportForOthers,
      }),
    )
    .with({ kind: "error" }, () => state.step)
    .exhaustive();

  return {
    step,
    // Submitted elsewhere: the report reached Swan, so there's nothing to show
    error: step === "Submitted" ? Option.None() : Option.Some({ error, call }),
  };
};

const getNextStep = (step: FraudReportFlowStep, values: FraudReportFormValues) => {
  const steps = getFlowSteps(values);
  return Option.fromUndefined(steps[steps.indexOf(step) + 1]).getOr(step);
};

// After a Continue that changed no answer, the steps already reached stay reachable. A changed
// answer can make later ones wrong (another victim, other transactions, other sub-steps)
const getFurthestStep = (
  previous: { furthestStep: FraudReportFlowStep; values: FraudReportFormValues },
  values: FraudReportFormValues,
  nextStep: FraudReportFlowStep,
) => {
  if (!deepEqual(values, previous.values)) {
    return nextStep;
  }

  const steps = getFlowSteps(values);
  return steps.indexOf(previous.furthestStep) > steps.indexOf(nextStep)
    ? previous.furthestStep
    : nextStep;
};

// A resumed or reopened draft, prefilled, on `step`: the flow moved there on its own
const openDraft = (
  savedCase: FraudReportCase,
  getStep: (values: FraudReportFormValues) => Pick<State, "step" | "furthestStep">,
): Partial<State> => {
  const values = toFormValues(savedCase);

  return {
    ...getStep(values),
    movedBy: "Flow",
    values,
    savedCase: Option.Some(savedCase),
    savedTransactionIds: toTransactionIds(values),
    error: Option.None(),
  };
};

const getDoneEvent = (step: FraudReportFlowStep, values: FraudReportFormValues) =>
  match(step)
    .returnType<Option<FraudReportEvent>>()
    .with("Intro", () => Option.Some({ type: "Started" }))
    .with(
      "Victim",
      "Transactions",
      "Incident",
      "Card",
      "Transfer",
      "Fraudster",
      "Documents",
      step => Option.Some({ type: "StepDone", step }),
    )
    .with("Review", () =>
      getCaseRail(values.transactions).map(rail => ({ type: "Submitted", rail })),
    )
    .with("Submitted", "Rejected", () => Option.None())
    .exhaustive();

export const useFraudReportFlow = ({
  api,
  onExit,
  onEvent,
  resumeFrom,
  openCase,
  canReportForOthers,
}: FraudReportFlowSource & {
  onExit: () => void;
  onEvent?: (event: FraudReportEvent) => void;
  resumeFrom?: FraudReportResumeFrom;
  // False when the user can only report for themselves: a victim rejection then ends the report
  canReportForOthers: boolean;
}) => {
  // The props' type ties a saved link to getCase: this only guards an API typed loosely
  const caseToOpen = api.getCase == null ? undefined : openCase;
  const [state, setState] = useState<State>(() =>
    caseToOpen != null
      ? { ...initialState, opening: AsyncData.Loading() }
      : resumeFrom == null
        ? initialState
        : { ...initialState, resumable: AsyncData.Loading() },
  );
  const pending = useRef(false);
  const mounted = useRef(false);
  // True while leaving goes back through the report's entries
  const leaving = useRef(false);
  // Drops the wait for the report's first entry when the flow unmounts meanwhile
  const stopGoingBack = useRef<() => void>(() => {});
  const onExitRef = useRef(onExit);
  const onEventRef = useRef(onEvent);
  const leftIntro = useRef(false);
  // The drafts are looked up, or the saved link's case read, once at start: a later api,
  // resumeFrom or openCase doesn't start another call
  const startRef = useRef({ api, resumeFrom, openCase: caseToOpen });
  // Stops the saved link's case read and its timeout
  const caseRequest = useRef<Option<() => void>>(Option.None());

  useLayoutEffect(() => {
    onExitRef.current = onExit;
    onEventRef.current = onEvent;
  });

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      stopGoingBack.current();
    };
  }, []);

  useEffect(() => {
    const { api, resumeFrom, openCase } = startRef.current;

    if (resumeFrom == null || openCase != null) {
      return;
    }

    const request = api.findDrafts(resumeFrom);

    const endLookup = (draft: Option<FraudReportCase>) => {
      setState(current => ({
        ...current,
        resumable: current.resumable.isLoading() ? AsyncData.Done(draft) : current.resumable,
      }));
    };

    // Next on the intro waits for the lookup: a call that never answers must not block the report
    const timeout = setTimeout(() => {
      request.cancel();
      endLookup(Option.None());
    }, DRAFT_LOOKUP_TIMEOUT_MS);

    request.onResolve(result => {
      clearTimeout(timeout);
      // Not finding drafts must not stop a report: it starts as a new one
      endLookup(result.toOption().flatMap(drafts => Option.fromUndefined(drafts[0])));
    });

    return () => {
      clearTimeout(timeout);
      request.cancel();
    };
  }, []);

  const readCase = useCallback(() => {
    const { api, openCase } = startRef.current;
    const { getCase } = api;

    if (openCase == null || getCase == null) {
      return;
    }

    caseRequest.current.tapSome(stop => stop());
    const request = getCase({ disputeCaseId: openCase.disputeCaseId });

    const fail = (failure: FraudReportOpeningFailure) =>
      setState(current => ({ ...current, opening: AsyncData.Done(Result.Error(failure)) }));

    // A read that never answers must not leave the loading view up: Try again shows instead
    const timeout = setTimeout(() => {
      request.cancel();
      caseRequest.current = Option.None();
      fail("LoadFailed");
    }, CASE_READ_TIMEOUT_MS);

    caseRequest.current = Option.Some(() => {
      clearTimeout(timeout);
      request.cancel();
    });

    request.onResolve(result => {
      clearTimeout(timeout);
      caseRequest.current = Option.None();

      result
        .mapError((): FraudReportOpeningFailure => "LoadFailed")
        .flatMap(found => getOpenedCase(found, openCase.accountId))
        .match({
          Ok: savedCase => {
            leftIntro.current = true;

            setState(current => ({
              ...current,
              ...openDraft(savedCase, values =>
                getOpenStep(values, parseFraudReportUrlStep(openCase.urlStep)),
              ),
              opening: AsyncData.Done(Result.Ok(null)),
            }));
          },
          Error: fail,
        });
    });
  }, []);

  useEffect(() => {
    readCase();

    return () => {
      caseRequest.current.tapSome(stop => stop());
    };
  }, [readCase]);

  // Reads the saved link's case again after a failed read
  const retryOpening = useCallback(() => {
    if (getOpeningFailure(state) !== "LoadFailed") {
      return;
    }

    setState(current => ({ ...current, opening: AsyncData.Loading() }));
    readCase();
  }, [readCase, state]);

  // Leaves an expired or canceled case's link for a new report, from the intro. Never after a
  // load error: the case may still be a draft. Returns whether it did, so the app's URL can follow
  const startNew = useCallback(() => {
    const failure = getOpeningFailure(state);

    if (failure !== "Expired" && failure !== "Canceled") {
      return false;
    }

    setState(initialState);
    return true;
  }, [state]);

  useLayoutEffect(() => {
    pending.current = state.saving;
  }, [state]);

  const getRequest = useCallback(
    (step: FraudReportFlowStep, values: FraudReportFormValues) =>
      match(step)
        .returnType<Option<FraudReportApiResult<FraudReportCase, FraudReportRejection>>>()
        .with("Intro", "Victim", "Documents", "Submitted", "Rejected", () => Option.None())
        .with("Transactions", "Incident", "Card", "Transfer", "Fraudster", () =>
          Option.Some(
            state.savedCase.match({
              None: () => api.draft(toDraftInput(values)),
              Some: savedCase =>
                api.update(
                  toUpdateInput({
                    disputeCaseId: savedCase.id,
                    values,
                    savedTransactionIds: state.savedTransactionIds,
                  }),
                ),
            }),
          ),
        )
        .with("Review", () => state.savedCase.map(({ id }) => api.submit({ disputeCaseId: id })))
        .exhaustive(),
    [api, state],
  );

  // Sends the call of `step`, then moves to the step after it
  const send = useCallback(
    (
      step: FraudReportFlowStep,
      values: FraudReportFormValues,
      request: FraudReportApiResult<FraudReportCase, FraudReportRejection>,
    ) => {
      const transactionIds = toTransactionIds(values);
      const nextStep = getNextStep(step, values);

      pending.current = true;
      setState(current => ({ ...current, values, saving: true, error: Option.None() }));

      request.onResolve(result => {
        result.match({
          Ok: savedCase => {
            setState(current => ({
              ...current,
              savedCase: Option.Some(savedCase),
              savedTransactionIds: transactionIds,
              saving: false,
              step: nextStep,
              furthestStep: getFurthestStep(state, values, nextStep),
              movedBy: "User",
              failedCall: Option.None(),
            }));
            getDoneEvent(step, values).tapSome(event => onEventRef.current?.(event));
          },
          Error: error => {
            const change = getErrorChange(
              state,
              values,
              error,
              step === "Review" ? "Submit" : "Save",
              canReportForOthers,
            );

            setState(current => ({
              ...current,
              saving: false,
              failedCall: Option.Some({ step, values }),
              movedBy: "Flow",
              // A rejection makes later answers doubtful. A failed call with changed answers
              // leaves the steps after this one out of date: Continue must send them first
              furthestStep:
                error.kind === "rejection" ? change.step : getFurthestStep(state, values, step),
              ...change,
            }));

            if (
              state.step !== "Rejected" &&
              change.step === "Rejected" &&
              error.kind === "rejection"
            ) {
              onEventRef.current?.({ type: "Rejected", rejection: error.rejection.__typename });
            }
          },
        });
      });
    },
    [canReportForOthers, state],
  );

  const next = useCallback(
    (input: Partial<FraudReportFormValues> = {}) => {
      if (
        pending.current ||
        state.saving ||
        // Leaving the documents step closes an upload that hasn't ended
        state.uploadingGroups.length > 0 ||
        isFinalStep(state.step) ||
        isOpening(state) ||
        (state.step === "Intro" && state.resumable.isLoading()) ||
        (state.step === "Review" && state.savedCase.isNone())
      ) {
        return;
      }

      const merged: FraudReportFormValues = { ...state.values, ...input };
      const { changed, kept } = getVictimChange({
        transactions: merged.transactions,
        previousVictimAccountMembershipId: state.values.victimAccountMembershipId,
        victimAccountMembershipId: input.victimAccountMembershipId,
      });

      const values: FraudReportFormValues = changed
        ? { ...merged, transactions: kept, ...emptyCardAnswers }
        : merged;

      getRequest(state.step, values).match({
        None: () => {
          const nextStep = getNextStep(state.step, values);

          setState(current => ({
            ...current,
            values,
            step: nextStep,
            furthestStep: getFurthestStep(state, values, nextStep),
            movedBy: "User",
            error: Option.None(),
            // Starting the report closes the offer: the draft stays, to expire or be found again
            resumable: closeOffer(current.resumable),
          }));
          getDoneEvent(state.step, values)
            .filter(({ type }) => type !== "Started" || !leftIntro.current)
            .tapSome(event => onEventRef.current?.(event));
          leftIntro.current = true;
        },
        Some: request => send(state.step, values, request),
      });
    },
    [getRequest, send, state],
  );

  const canMove = useCallback(
    () =>
      !pending.current &&
      !state.saving &&
      state.uploadingGroups.length === 0 &&
      !isFinalStep(state.step) &&
      !isOpening(state),
    [state],
  );

  const moveTo = useCallback((step: FraudReportFlowStep) => {
    setState(current => ({ ...current, step, movedBy: "User", error: Option.None() }));
  }, []);

  const previous = useCallback(() => {
    if (!canMove()) {
      return;
    }

    const steps = getFlowSteps(state.values);

    Option.fromUndefined(steps[steps.indexOf(state.step) - 1]).tapSome(moveTo);
  }, [canMove, moveTo, state]);

  // Jumps to a step the report already reached, back or forward, keeping every answer.
  // Returns whether the flow moves, so a refused step can be taken out of the app's URL
  const goTo = useCallback(
    (step: FraudReportFlowStep) => {
      if (!canMove() || step === "Intro" || step === state.step) {
        return false;
      }

      const steps = getFlowSteps(state.values);
      const index = steps.indexOf(step);

      if (index === -1 || index > steps.indexOf(state.furthestStep)) {
        return false;
      }

      moveTo(step);
      return true;
    },
    [canMove, moveTo, state],
  );

  // The documents step reports its uploads here, so no move closes an upload that hasn't ended.
  // Internal to FraudReport: a call from an app would block every move until the step unmounts
  const setUploading = useCallback((group: FraudReportDocumentGroup, uploading: boolean) => {
    setState(current => {
      const others = current.uploadingGroups.filter(item => item !== group);
      const uploadingGroups = uploading ? [...others, group] : others;

      return uploadingGroups.length === current.uploadingGroups.length
        ? current
        : { ...current, uploadingGroups };
    });
  }, []);

  // A cancel that ends after the user left must not take them away from where they went
  const exit = useCallback(() => {
    // Leaving while a saved link's case is read: its answer must not reopen the report
    caseRequest.current.tapSome(stop => stop());
    caseRequest.current = Option.None();

    if (mounted.current && !leaving.current) {
      leaving.current = true;
      // The report keeps its screen while it goes back, as while a call runs
      setState(current => ({ ...current, saving: true }));

      // Only `FraudReport` with a step URL gives entries a position: without one, this calls
      // back at once
      stopGoingBack.current = goBackToReportStart(() => {
        leaving.current = false;

        if (mounted.current) {
          setState(initialState);
          onExitRef.current();
        }
      });
    }
  }, []);

  const sendCancel = useCallback(
    ({
      cancelCase,
      disputeCaseId,
    }: {
      cancelCase: NonNullable<FraudReportFlowApi["cancel"]>;
      disputeCaseId: string;
    }) => {
      pending.current = true;
      setState(current => ({ ...current, saving: true, error: Option.None() }));

      cancelCase({ disputeCaseId }).onResolve(result => {
        result.match({
          Ok: exit,
          Error: error =>
            match(error)
              .with({ kind: "rejection" }, () => {
                const change = getErrorChange(
                  state,
                  state.values,
                  error,
                  "Cancel",
                  canReportForOthers,
                );

                if (change.step === "Submitted") {
                  setState(current => ({
                    ...current,
                    saving: false,
                    movedBy: "Flow",
                    furthestStep: change.step,
                    ...change,
                  }));
                } else {
                  // Canceled, expired or gone: there's nothing left to discard
                  exit();
                }
              })
              .with({ kind: "error" }, () => {
                setState(current => ({
                  ...current,
                  saving: false,
                  error: Option.Some({ error, call: "Cancel" }),
                }));
              })
              .exhaustive(),
        });
      });
    },
    [canReportForOthers, exit, state],
  );

  const cancel = useCallback(() => {
    if (pending.current || state.saving) {
      return;
    }

    // The report is over: leave, and let any draft left behind expire
    const disputeCaseId = isFinalStep(state.step)
      ? Option.None<string>()
      : state.savedCase.map(({ id }) => id);

    Option.allFromDict({ cancelCase: Option.fromUndefined(api.cancel), disputeCaseId }).match({
      None: exit,
      Some: sendCancel,
    });
  }, [api, exit, sendCancel, state]);

  const retry = useCallback(() => {
    if (pending.current || state.saving || state.step !== "Rejected") {
      return;
    }

    state.failedCall.tapSome(({ step, values }) => {
      getRequest(step, values).tapSome(request => send(step, values, request));
    });
  }, [getRequest, send, state]);

  const resume = useCallback(() => {
    if (pending.current || state.saving || state.step !== "Intro") {
      return;
    }

    getDraft(state).tapSome(savedCase => {
      leftIntro.current = true;

      setState(current => ({
        ...current,
        ...openDraft(savedCase, values => {
          const step = getResumeStep(values, startRef.current.resumeFrom?.transactionIds);
          return { step, furthestStep: getReachedStep(step) };
        }),
        resumable: closeOffer(current.resumable),
      }));
    });
  }, [state]);

  const startOver = useCallback(() => {
    if (pending.current || state.saving || state.step !== "Intro") {
      return;
    }

    getDraft(state).tapSome(draft => {
      if (api.cancel == null) {
        setState(current => ({
          ...current,
          error: Option.None(),
          resumable: closeOffer(current.resumable),
        }));
        return;
      }

      // Kept, the old draft would be offered again on the same transactions
      pending.current = true;
      setState(current => ({ ...current, saving: true, error: Option.None() }));

      api.cancel({ disputeCaseId: draft.id }).onResolve(result => {
        setState(current => {
          const closed = { resumable: closeOffer(current.resumable) };

          return {
            ...current,
            saving: false,
            ...result.match<Partial<State>>({
              Ok: () => closed,
              Error: error => {
                const change = getErrorChange(
                  state,
                  state.values,
                  error,
                  "Cancel",
                  canReportForOthers,
                );

                return match(error)
                  .returnType<Partial<State>>()
                  .with({ kind: "rejection" }, () =>
                    change.step === "Submitted"
                      ? // Submitted elsewhere: a new report on these transactions would be rejected
                        {
                          ...change,
                          ...closed,
                          savedCase: Option.Some(draft),
                          movedBy: "Flow",
                          furthestStep: change.step,
                        }
                      : // Canceled, expired or gone: there's nothing left to discard or resume
                        closed,
                  )
                  .with({ kind: "error" }, () => ({
                    error: Option.Some<FlowFailure>({ error, call: "Cancel" }),
                  }))
                  .exhaustive();
              },
            }),
          };
        });
      });
    });
  }, [api, canReportForOthers, state]);

  return {
    step: state.step,
    movedBy: state.movedBy,
    detailsSteps: getDetailsSteps(state.values),
    values: state.values,
    disputeCaseId: state.savedCase.map(({ id }) => id),
    supportingDocumentCollectionId: state.savedCase.map(
      ({ supportingDocumentCollection }) => supportingDocumentCollection.id,
    ),
    saving: state.saving,
    error: state.error.map(({ error }) => error),
    errorCall: state.error.map(({ call }) => call),
    uploading: state.uploadingGroups.length > 0,
    next,
    previous,
    goTo,
    setUploading,
    cancel,
    retry,
    canReportForOthers,
    resumable: state.resumable,
    resume,
    startOver,
    // Loading or failed: there's no report to show or move in yet
    isOpening: isOpening(state),
    openingFailure: getOpeningFailure(state),
    retryOpening,
    startNew,
  };
};
