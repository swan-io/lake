import { AsyncData, Option } from "@bloodyowl/boxed";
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
import type { FraudReportCall } from "../utils/fraudReport/messages";
import { toFormValues } from "../utils/fraudReport/prefill";
import { FraudReportCaseRail, getCaseRail } from "../utils/fraudReport/rail";
import { getRejectionStep } from "../utils/fraudReport/rejections";
import { getResumeStep } from "../utils/fraudReport/resume";
import {
  FraudReportFlowStep,
  FraudReportLayoutStep,
  getDetailsSteps,
} from "../utils/fraudReport/stepper";
import {
  FraudReportFormValues,
  toDraftInput,
  toTransactionIds,
  toUpdateInput,
} from "../utils/fraudReport/toInput";
import {
  FraudReportCase,
  FraudReportRejection,
  fraudReportSteps,
} from "../utils/fraudReport/types";
import { getVictimChange } from "../utils/fraudReport/victim";

export type FraudReportFlowApi = Pick<
  FraudReportApi,
  "draft" | "update" | "submit" | "cancel" | "findDrafts"
>;

// The transactions the report starts from, when the user opened it from one of them
export type FraudReportResumeFrom = { accountId: string; transactionIds: string[] };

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
};

// Keeps "no lookup" and "looking" as they are, so only an offer turns into "nothing to offer"
const closeOffer = (resumable: State["resumable"]) =>
  resumable.map(() => Option.None<FraudReportCase>());

const getDraft = (state: State) => state.resumable.toOption().flatMap(draft => draft);

export const DRAFT_LOOKUP_TIMEOUT_MS = 5000;

const isFinalStep = (step: FraudReportFlowStep) => step === "Submitted" || step === "Rejected";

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

const getSteps = (values: FraudReportFormValues) =>
  fraudReportSteps.flatMap((step): FraudReportFlowStep[] =>
    step === "Details" ? getDetailsSteps(values) : [step],
  );

const getNextStep = (step: FraudReportFlowStep, values: FraudReportFormValues) => {
  const steps = getSteps(values);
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

  const steps = getSteps(values);
  return steps.indexOf(previous.furthestStep) > steps.indexOf(nextStep)
    ? previous.furthestStep
    : nextStep;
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
  canReportForOthers,
}: {
  api: FraudReportFlowApi;
  onExit: () => void;
  onEvent?: (event: FraudReportEvent) => void;
  resumeFrom?: FraudReportResumeFrom;
  // False when the user can only report for themselves: a victim rejection then ends the report
  canReportForOthers: boolean;
}) => {
  const [state, setState] = useState(() =>
    resumeFrom == null ? initialState : { ...initialState, resumable: AsyncData.Loading() },
  );
  const pending = useRef(false);
  const mounted = useRef(false);
  const onExitRef = useRef(onExit);
  const onEventRef = useRef(onEvent);
  const leftIntro = useRef(false);
  // The drafts are looked up once, at start: a later api or resumeFrom doesn't start another lookup
  const startRef = useRef({ api, resumeFrom });

  useLayoutEffect(() => {
    onExitRef.current = onExit;
    onEventRef.current = onEvent;
  });

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  useEffect(() => {
    const { api, resumeFrom } = startRef.current;

    if (resumeFrom == null) {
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
      !isFinalStep(state.step),
    [state],
  );

  const moveTo = useCallback((step: FraudReportFlowStep) => {
    setState(current => ({ ...current, step, movedBy: "User", error: Option.None() }));
  }, []);

  const previous = useCallback(() => {
    if (!canMove()) {
      return;
    }

    const steps = getSteps(state.values);

    Option.fromUndefined(steps[steps.indexOf(state.step) - 1]).tapSome(moveTo);
  }, [canMove, moveTo, state]);

  // Jumps to a step the report already reached, back or forward, keeping every answer.
  // Returns whether the flow moves, so a refused step can be taken out of the app's URL
  const goTo = useCallback(
    (step: FraudReportFlowStep) => {
      if (!canMove() || step === "Intro" || step === state.step) {
        return false;
      }

      const steps = getSteps(state.values);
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
    if (mounted.current) {
      setState(initialState);
      onExitRef.current();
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
      const values = toFormValues(savedCase);
      const step = getResumeStep(values, startRef.current.resumeFrom?.transactionIds);
      leftIntro.current = true;

      setState(current => ({
        ...current,
        step,
        furthestStep: step,
        movedBy: "Flow",
        values,
        savedCase: Option.Some(savedCase),
        savedTransactionIds: toTransactionIds(values),
        error: Option.None(),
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
  };
};
