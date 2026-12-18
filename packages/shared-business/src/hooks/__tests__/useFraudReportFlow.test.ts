import { Future, Result } from "@bloodyowl/boxed";
import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, test, vi } from "vitest";
import type { FraudReportDocumentGroup } from "../../utils/fraudReport/documents";
import {
  createFakeFraudReportApi,
  createFakeTransaction,
  FakeFraudReportApiConfig,
  FakeTransaction,
} from "../../utils/fraudReport/fakeApi";
import { DRAFT_LIFETIME_DAYS } from "../../utils/fraudReport/resume";
import type { FraudReportFormValues } from "../../utils/fraudReport/toInput";
import type {
  FraudReportCase,
  FraudReportRejection,
  FraudReportTransaction,
} from "../../utils/fraudReport/types";
import {
  CASE_READ_TIMEOUT_MS,
  DRAFT_LOOKUP_TIMEOUT_MS,
  FraudReportEvent,
  FraudReportFlowApi,
  FraudReportFlowStep,
  FraudReportOpenCase,
  FraudReportResumeFrom,
  useFraudReportFlow,
} from "../useFraudReportFlow";

const card = createFakeTransaction("card-1", "CardOutDebit");
const transfer = createFakeTransaction("transfer-1", "SepaCreditTransferOut");

const incident: Partial<FraudReportFormValues> = {
  reportedReason: "Unauthorized",
  reportedTypology: "Other",
  description: "Payments I didn't make",
};

type Call = { name: keyof FraudReportFlowApi; input: unknown };

const seededTransactions = (): FakeTransaction[] => [
  {
    id: "card-1",
    accountId: "account-1",
    type: "CardOutDebit",
    cardholderAccountMembershipId: "member-1",
  },
  { id: "transfer-1", accountId: "account-1", type: "SepaCreditTransferOut" },
];

const setup = (
  config: Partial<FakeFraudReportApiConfig> = {},
  {
    fake = createFakeFraudReportApi({
      transactions: seededTransactions(),
      accountMemberships: [
        { id: "member-1", accountId: "account-1" },
        { id: "member-2", accountId: "account-1" },
      ],
      ...config,
    }),
    resumeFrom,
    canReportForOthers = true,
    withCancel = true,
    withGetCase = true,
    openCase,
  }: {
    fake?: ReturnType<typeof createFakeFraudReportApi>;
    resumeFrom?: FraudReportResumeFrom;
    openCase?: FraudReportOpenCase;
    canReportForOthers?: boolean;
    withCancel?: boolean;
    withGetCase?: boolean;
  } = {},
) => {
  const calls: Call[] = [];

  const api: FraudReportFlowApi = {
    draft: input => {
      calls.push({ name: "draft", input });
      return fake.draft(input);
    },
    update: input => {
      calls.push({ name: "update", input });
      return fake.update(input);
    },
    submit: input => {
      calls.push({ name: "submit", input });
      return fake.submit(input);
    },
    cancel: withCancel
      ? input => {
          calls.push({ name: "cancel", input });
          return fake.cancel(input);
        }
      : undefined,
    findDrafts: input => {
      calls.push({ name: "findDrafts", input });
      return fake.findDrafts(input);
    },
    getCase: withGetCase
      ? input => {
          calls.push({ name: "getCase", input });
          return fake.getCase(input);
        }
      : undefined,
  };

  const onExit = vi.fn();
  const onEvent = vi.fn();
  // Without getCase, a saved link only type-checks through a loosely typed API, as tested below
  const props = { api, onExit, onEvent, resumeFrom, openCase, canReportForOthers } as Parameters<
    typeof useFraudReportFlow
  >[0];
  const { result, rerender, unmount } = renderHook(() => useFraudReportFlow(props));

  return {
    result,
    fake,
    calls,
    onExit,
    rerender,
    unmount,
    callNames: () => calls.map(({ name }) => name),
    events: () => onEvent.mock.calls.map(([event]) => event),
    next: (values?: Partial<FraudReportFormValues>) => act(() => result.current.next(values)),
    previous: () => act(() => result.current.previous()),
    cancel: () => act(() => result.current.cancel()),
    resume: () => act(() => result.current.resume()),
    startOver: () => act(() => result.current.startOver()),
    retry: () => act(() => result.current.retry()),
    retryOpening: () => act(() => result.current.retryOpening()),
    startNew: () => act(() => result.current.startNew()),
    goTo: (step: FraudReportFlowStep) => {
      let accepted = false;
      act(() => {
        accepted = result.current.goTo(step);
      });
      return accepted;
    },
    setUploading: (group: FraudReportDocumentGroup, uploading: boolean) =>
      act(() => result.current.setUploading(group, uploading)),
  };
};

type Flow = ReturnType<typeof setup>;

const startReport = (
  flow: Flow,
  { victim, transactions }: { victim: string; transactions: FraudReportTransaction[] },
) => {
  flow.next();
  flow.next({ victimAccountMembershipId: victim });
  flow.next({ transactions });
};

const goBackTo = (flow: Flow, step: string) => {
  for (let index = 0; index < 10 && flow.result.current.step !== step; index++) {
    flow.previous();
  }
  expect(flow.result.current.step).toBe(step);
};

const walkToSubmitted = (flow: Flow, incidentValues = incident) => {
  flow.next(incidentValues);
  for (let index = 0; index < 6 && flow.result.current.step !== "Submitted"; index++) {
    flow.next();
  }
  expect(flow.result.current.step).toBe("Submitted");
};

// Needs a fake where card-1 is already reported: the submit's rejection sends the user back to
// Transactions, since transfer-1 can still be reported
const walkToSentBack = (flow: Flow) => {
  startReport(flow, { victim: "member-1", transactions: [card, transfer] });
  flow.next(incident);
  flow.next();
  flow.next();
  flow.next();
  expect(flow.result.current.step).toBe("Transactions");
  expect(flow.result.current.error.isSome()).toBe(true);
};

// Needs a fake where card-1 is already reported, so the submit is rejected
const walkToRejected = (flow: Flow) => {
  startReport(flow, { victim: "member-1", transactions: [card] });
  flow.next(incident);
  flow.next();
  flow.next();
  flow.next();
  expect(flow.result.current.step).toBe("Rejected");
};

afterEach(() => {
  vi.useRealTimers();
});

describe("step moves", () => {
  test("walks a card-only report from the intro to the submitted step", () => {
    const flow = setup();
    const steps = [flow.result.current.step];

    for (const values of [
      undefined,
      { victimAccountMembershipId: "member-1" },
      { transactions: [card] },
      incident,
      { isLostOrStolen: true },
      undefined,
      undefined,
    ]) {
      flow.next(values);
      steps.push(flow.result.current.step);
    }

    expect(steps).toEqual([
      "Intro",
      "Victim",
      "Transactions",
      "Incident",
      "Card",
      "Documents",
      "Review",
      "Submitted",
    ]);
  });

  test("goes through every Details sub-step of the report, both ways", () => {
    const flow = setup();
    startReport(flow, { victim: "member-2", transactions: [transfer, card] });
    flow.next({ ...incident, reportedReason: "Manipulated" });

    const forward = [];
    for (let index = 0; index < 4 && flow.result.current.step !== "Documents"; index++) {
      forward.push(flow.result.current.step);
      flow.next();
    }

    const backward = [];
    for (let index = 0; index < 4 && flow.result.current.step !== "Incident"; index++) {
      flow.previous();
      backward.push(flow.result.current.step);
    }

    expect(forward).toEqual(["Fraudster", "Card"]);
    expect(backward).toEqual(["Card", "Fraudster", "Incident"]);
    expect(flow.result.current.detailsSteps).toEqual(["Fraudster", "Card"]);
  });

  test("goes back one step at a time without calling the API", () => {
    const flow = setup();
    startReport(flow, { victim: "member-1", transactions: [card] });
    flow.next(incident);
    const callsBefore = flow.callNames();

    const steps = [flow.result.current.step];
    for (let index = 0; index < 5; index++) {
      flow.previous();
      steps.push(flow.result.current.step);
    }

    expect(steps).toEqual(["Card", "Incident", "Transactions", "Victim", "Intro", "Intro"]);
    expect(flow.callNames()).toEqual(callsBefore);
  });

  test("keeps the values entered on a step when the user goes back to it", () => {
    const flow = setup();
    startReport(flow, { victim: "member-1", transactions: [card] });
    flow.next(incident);
    flow.previous();

    expect(flow.result.current.values).toEqual({
      transactions: [card],
      victimAccountMembershipId: "member-1",
      ...incident,
    });
  });
});

describe("go to a step", () => {
  const walkToDocuments = (flow: Flow) => {
    for (let index = 0; index < 4 && flow.result.current.step !== "Documents"; index++) {
      flow.next();
    }
    expect(flow.result.current.step).toBe("Documents");
  };

  test.each<{ from: FraudReportFlowStep; to: FraudReportFlowStep }>([
    { from: "Review", to: "Documents" },
    { from: "Documents", to: "Card" },
    { from: "Documents", to: "Fraudster" },
    { from: "Card", to: "Incident" },
    { from: "Documents", to: "Victim" },
  ])("goes back from $from to $to, keeping the answers given", ({ from, to }) => {
    const flow = setup();
    startReport(flow, { victim: "member-1", transactions: [transfer, card] });
    flow.next({ ...incident, reportedReason: "Manipulated" });
    for (let index = 0; index < 5 && flow.result.current.step !== from; index++) {
      flow.next();
    }
    expect(flow.result.current.step).toBe(from);
    const { values } = flow.result.current;

    const accepted = flow.goTo(to);

    expect(accepted).toBe(true);
    expect(flow.result.current.step).toBe(to);
    expect(flow.result.current.values).toBe(values);
  });

  test("goes forward again with Continue after a jump back", () => {
    const flow = setup();
    startReport(flow, { victim: "member-1", transactions: [card] });
    flow.next(incident);
    walkToDocuments(flow);

    flow.goTo("Incident");
    flow.next(incident);

    expect(flow.result.current.step).toBe("Card");
  });

  test("goes forward again to a step already reached, up to the review step, keeping the answers", () => {
    const flow = setup();
    startReport(flow, { victim: "member-1", transactions: [card] });
    flow.next(incident);
    walkToDocuments(flow);
    flow.next();
    expect(flow.result.current.step).toBe("Review");
    const { values } = flow.result.current;

    flow.goTo("Victim");
    const accepted = [flow.goTo("Card"), flow.goTo("Review")];

    expect(accepted).toEqual([true, true]);
    expect(flow.result.current.step).toBe("Review");
    expect(flow.result.current.values).toBe(values);
  });

  test("keeps the steps reached after a Continue that changes no answer", () => {
    const flow = setup();
    startReport(flow, { victim: "member-1", transactions: [card] });
    flow.next(incident);
    walkToDocuments(flow);

    flow.goTo("Incident");
    flow.next(incident);
    expect(flow.result.current.step).toBe("Card");

    expect(flow.goTo("Documents")).toBe(true);
    expect(flow.result.current.step).toBe("Documents");
  });

  test("refuses to go past the step a Continue that changes an answer led to", () => {
    const flow = setup();
    startReport(flow, { victim: "member-1", transactions: [card] });
    flow.next(incident);
    walkToDocuments(flow);

    flow.goTo("Incident");
    flow.next({ ...incident, description: "Another description" });
    expect(flow.result.current.step).toBe("Card");

    expect(flow.goTo("Documents")).toBe(false);
    expect(flow.result.current.step).toBe("Card");
  });

  test("refuses to go past a step whose changed answers failed to save", () => {
    const flow = setup();
    startReport(flow, { victim: "member-1", transactions: [card] });
    flow.next(incident);
    walkToDocuments(flow);
    flow.goTo("Incident");
    vi.spyOn(flow.fake, "update").mockReturnValueOnce(
      Future.value(Result.Error({ kind: "error" as const, error: new Error("Network error") })),
    );

    flow.next({ ...incident, description: "Another description" });
    expect(flow.result.current.step).toBe("Incident");
    expect(flow.result.current.error.isSome()).toBe(true);

    expect(flow.goTo("Card")).toBe(false);
    expect(flow.goTo("Victim")).toBe(true);
  });

  test("still goes back when changed answers drop the furthest step from the report", () => {
    const flow = setup();
    startReport(flow, { victim: "member-1", transactions: [card] });
    flow.next(incident);
    walkToDocuments(flow);
    flow.goTo("Transactions");
    vi.spyOn(flow.fake, "update").mockReturnValueOnce(
      Future.value(Result.Error({ kind: "error" as const, error: new Error("Network error") })),
    );
    flow.next({ transactions: [transfer] });
    expect(flow.result.current.step).toBe("Transactions");

    expect(flow.goTo("Victim")).toBe(true);
  });

  test("goes up to the step a resume opened", () => {
    const earlier = leaveDraft();
    const flow = setup({}, { fake: earlier.fake, resumeFrom: fromCard });
    flow.resume();
    expect(flow.result.current.step).toBe("Card");

    expect(flow.goTo("Incident")).toBe(true);
    expect(flow.goTo("Card")).toBe(true);
    expect(flow.goTo("Documents")).toBe(false);
  });

  test("forgets the steps reached once the report is cancelled", () => {
    const flow = setup();
    startReport(flow, { victim: "member-1", transactions: [card] });
    flow.next(incident);
    act(() => flow.result.current.cancel());
    expect(flow.result.current.step).toBe("Intro");

    flow.next();

    expect(flow.goTo("Incident")).toBe(false);
    expect(flow.result.current.step).toBe("Victim");
  });

  test("refuses to go past the step a rejection sent the user back to", () => {
    const flow = setup({ alreadyReported: [{ transactionId: "card-1", disputeCaseId: null }] });
    walkToSentBack(flow);

    expect(flow.goTo("Incident")).toBe(false);
    expect(flow.result.current.step).toBe("Transactions");
  });

  test.each<{ name: string; to: FraudReportFlowStep }>([
    { name: "the intro", to: "Intro" },
    { name: "the current step", to: "Card" },
    { name: "a step not reached yet", to: "Documents" },
    { name: "the review step", to: "Review" },
    { name: "a sub-step the report doesn't go through", to: "Transfer" },
    { name: "a sub-step the report doesn't go through yet", to: "Fraudster" },
    { name: "the submitted step", to: "Submitted" },
    { name: "the rejected step", to: "Rejected" },
  ])("refuses to go to $name", ({ to }) => {
    const flow = setup();
    startReport(flow, { victim: "member-1", transactions: [card] });
    flow.next(incident);
    expect(flow.result.current.step).toBe("Card");
    const { values } = flow.result.current;

    const accepted = flow.goTo(to);

    expect(accepted).toBe(false);
    expect(flow.result.current.step).toBe("Card");
    expect(flow.result.current.values).toBe(values);
  });

  test("refuses while a call is pending, also before the hook re-renders", () => {
    vi.useFakeTimers();
    const flow = setup({ delay: 100 });
    flow.next();
    flow.next({ victimAccountMembershipId: "member-1" });

    act(() => {
      flow.result.current.next({ transactions: [card] });
      flow.result.current.goTo("Victim");
    });
    flow.goTo("Victim");
    expect(flow.result.current.step).toBe("Transactions");

    act(() => vi.advanceTimersByTime(100));
    expect(flow.result.current.step).toBe("Incident");
  });

  test("refuses while a document uploads, until every group's upload ends", () => {
    const flow = setup();
    startReport(flow, { victim: "member-1", transactions: [card] });
    flow.next(incident);
    walkToDocuments(flow);

    flow.setUploading("PoliceReport", true);
    flow.setUploading("OtherDocuments", true);
    expect(flow.result.current.uploading).toBe(true);
    flow.goTo("Incident");
    expect(flow.result.current.step).toBe("Documents");

    flow.setUploading("PoliceReport", false);
    expect(flow.result.current.uploading).toBe(true);
    flow.goTo("Incident");
    expect(flow.result.current.step).toBe("Documents");

    flow.setUploading("OtherDocuments", false);
    expect(flow.result.current.uploading).toBe(false);
    flow.goTo("Incident");
    expect(flow.result.current.step).toBe("Incident");
  });

  test("refuses Next and Previous while a document uploads", () => {
    const flow = setup();
    startReport(flow, { victim: "member-1", transactions: [card] });
    flow.next(incident);
    walkToDocuments(flow);
    flow.setUploading("PoliceReport", true);

    flow.next();
    flow.previous();
    expect(flow.result.current.step).toBe("Documents");

    flow.setUploading("PoliceReport", false);
    flow.previous();
    expect(flow.result.current.step).toBe("Card");
  });

  test("forgets the uploads when the report is canceled", () => {
    const flow = setup();
    startReport(flow, { victim: "member-1", transactions: [card] });
    flow.next(incident);
    walkToDocuments(flow);
    flow.setUploading("PoliceReport", true);

    flow.cancel();

    expect(flow.onExit).toHaveBeenCalledTimes(1);
    expect(flow.result.current.uploading).toBe(false);
  });

  test("refuses on the submitted step", () => {
    const flow = setup();
    startReport(flow, { victim: "member-1", transactions: [card] });
    walkToSubmitted(flow);

    flow.goTo("Documents");

    expect(flow.result.current.step).toBe("Submitted");
  });

  test("stays on the rejected step with its rejection", () => {
    const flow = setup({ alreadyReported: [{ transactionId: "card-1", disputeCaseId: null }] });
    walkToRejected(flow);
    const { error } = flow.result.current;

    flow.goTo("Documents");

    expect(flow.result.current.step).toBe("Rejected");
    expect(flow.result.current.error).toBe(error);
  });

  test("clears the error, without calling the API or reporting an event", () => {
    const flow = setup();
    startReport(flow, { victim: "member-1", transactions: [card] });
    vi.spyOn(flow.fake, "update").mockReturnValue(
      Future.value(Result.Error({ kind: "error" as const, error: new Error("Network error") })),
    );
    flow.next(incident);
    expect(flow.result.current.step).toBe("Incident");
    expect(flow.result.current.error.isSome()).toBe(true);
    const callsBefore = flow.callNames();
    const eventsBefore = flow.events();

    flow.goTo("Transactions");

    expect(flow.result.current.step).toBe("Transactions");
    expect(flow.result.current.error.isNone()).toBe(true);
    expect(flow.result.current.errorCall.isNone()).toBe(true);
    expect(flow.callNames()).toEqual(callsBefore);
    expect(flow.events()).toEqual(eventsBefore);
  });
});

describe("who moved the flow", () => {
  test("starts as moved by the flow", () => {
    const flow = setup();

    expect(flow.result.current.movedBy).toBe("Flow");
  });

  test("counts a rejection that sends the user back as the flow's move", () => {
    const flow = setup({ alreadyReported: [{ transactionId: "card-1", disputeCaseId: null }] });

    walkToSentBack(flow);

    expect(flow.result.current.movedBy).toBe("Flow");
  });

  test.each<{ name: string; move: (flow: Flow) => void }>([
    { name: "Next", move: flow => flow.next({ transactions: [transfer] }) },
    { name: "Previous", move: flow => flow.previous() },
    { name: "goTo", move: flow => flow.goTo("Victim") },
  ])("counts $name as the user's move", ({ move }) => {
    const flow = setup({ alreadyReported: [{ transactionId: "card-1", disputeCaseId: null }] });
    walkToSentBack(flow);

    move(flow);

    expect(flow.result.current.step).not.toBe("Transactions");
    expect(flow.result.current.movedBy).toBe("User");
  });

  test("counts a retry that moves on as the user's move", () => {
    const flow = setup();
    startReport(flow, { victim: "member-1", transactions: [card] });
    flow.next(incident);
    flow.next();
    flow.next();
    vi.spyOn(flow.fake, "submit").mockReturnValueOnce(notFound());
    flow.next();
    expect(flow.result.current.step).toBe("Rejected");
    expect(flow.result.current.movedBy).toBe("Flow");

    flow.retry();

    expect(flow.result.current.step).toBe("Submitted");
    expect(flow.result.current.movedBy).toBe("User");
  });

  test("counts a resume as the flow's move", () => {
    const earlier = leaveDraft();
    const flow = setup({}, { fake: earlier.fake, resumeFrom: fromCard });
    expect(getOfferedId(flow)).toBeDefined();

    flow.resume();

    expect(flow.result.current.step).toBe("Card");
    expect(flow.result.current.movedBy).toBe("Flow");
  });

  test("counts a cancel as the flow's move", () => {
    const flow = setup();
    startReport(flow, { victim: "member-1", transactions: [card] });

    flow.cancel();

    expect(flow.result.current.step).toBe("Intro");
    expect(flow.result.current.movedBy).toBe("Flow");
  });
});

describe("API calls", () => {
  test("calls nothing before the transactions are confirmed, then drafts once and updates once per step", () => {
    const flow = setup();
    flow.next();
    flow.next({ victimAccountMembershipId: "member-2" });
    expect(flow.callNames()).toEqual([]);

    flow.next({ transactions: [transfer] });
    expect(flow.callNames()).toEqual(["draft"]);

    flow.next({ ...incident, reportedReason: "Manipulated" });
    flow.next({ fraudsterChannels: ["Phone"] });
    flow.next();
    expect(flow.callNames()).toEqual(["draft", "update", "update", "update"]);

    flow.next();
    expect(flow.callNames()).toEqual(["draft", "update", "update", "update"]);

    flow.next();
    expect(flow.callNames()).toEqual(["draft", "update", "update", "update", "submit"]);
  });

  test("updates the draft when the selection changes after it exists", () => {
    const flow = setup();
    startReport(flow, { victim: "member-1", transactions: [transfer] });
    flow.previous();
    flow.next({ transactions: [transfer, card] });

    expect(flow.calls).toEqual([
      {
        name: "draft",
        input: { transactionIds: ["transfer-1"], victimAccountMembershipId: "member-1" },
      },
      {
        name: "update",
        input: expect.objectContaining({ transactionIds: ["transfer-1", "card-1"] }),
      },
    ]);
    expect(flow.result.current.step).toBe("Incident");
    expect(flow.result.current.detailsSteps).toEqual(["Card"]);

    flow.next(incident);
    expect(flow.calls.at(-1)?.input).not.toHaveProperty("transactionIds");
  });

  test("leaves the transaction IDs out of an update when the selection didn't change", () => {
    const flow = setup();
    startReport(flow, { victim: "member-1", transactions: [card] });
    flow.next(incident);

    expect(flow.calls.at(-1)?.name).toBe("update");
    expect(flow.calls.at(-1)?.input).not.toHaveProperty("transactionIds");
  });

  test("sends the new selection again when its update failed", () => {
    const flow = setup();
    startReport(flow, { victim: "member-1", transactions: [card] });
    flow.previous();
    vi.spyOn(flow.fake, "update").mockReturnValueOnce(
      Future.value(Result.Error({ kind: "error" as const, error: new Error("Network error") })),
    );

    flow.next({ transactions: [card, transfer] });
    flow.next({ transactions: [card, transfer] });

    expect(flow.calls.at(-1)?.input).toHaveProperty("transactionIds", ["card-1", "transfer-1"]);
  });

  test("shows the call as pending and ignores Next and Previous until it ends", () => {
    vi.useFakeTimers();
    const flow = setup({ delay: 100 });
    startReport(flow, { victim: "member-1", transactions: [card] });

    expect(flow.result.current.saving).toBe(true);
    expect(flow.result.current.step).toBe("Transactions");

    flow.next({ transactions: [card] });
    flow.previous();
    expect(flow.callNames()).toEqual(["draft"]);
    expect(flow.result.current.step).toBe("Transactions");

    const nextWhileSaving = flow.result.current.next;
    const previousWhileSaving = flow.result.current.previous;
    act(() => vi.advanceTimersByTime(100));
    expect(flow.result.current.saving).toBe(false);
    expect(flow.result.current.step).toBe("Incident");

    act(() => nextWhileSaving({ transactions: [card] }));
    expect(flow.callNames()).toEqual(["draft"]);

    act(() => previousWhileSaving());
    expect(flow.result.current.step).toBe("Incident");
  });

  test("ignores a Next called after a call ends but before the hook re-renders", () => {
    vi.useFakeTimers();
    const flow = setup({ delay: 100 });
    startReport(flow, { victim: "member-1", transactions: [card] });

    act(() => {
      vi.advanceTimersByTime(100);
      flow.result.current.next({ transactions: [card] });
    });

    expect(flow.callNames()).toEqual(["draft"]);
  });

  test("ignores a Previous called right after Next, before the hook re-renders", () => {
    vi.useFakeTimers();
    const flow = setup({ delay: 100 });
    flow.next();
    flow.next({ victimAccountMembershipId: "member-1" });

    act(() => {
      flow.result.current.next({ transactions: [card] });
      flow.result.current.previous();
    });

    expect(flow.result.current.step).toBe("Transactions");
  });

  test("ignores a second Next called before the first one re-renders", () => {
    vi.useFakeTimers();
    const flow = setup({ delay: 100 });
    flow.next();
    flow.next({ victimAccountMembershipId: "member-1" });

    act(() => {
      flow.result.current.next({ transactions: [card] });
      flow.result.current.next({ transactions: [card] });
    });

    expect(flow.callNames()).toEqual(["draft"]);
  });
});

describe("victim", () => {
  test("exposes the victim only in the values, and the case ID once the draft exists", () => {
    const flow = setup();
    flow.next();
    flow.next({ victimAccountMembershipId: "member-2" });

    expect(flow.result.current.disputeCaseId.isNone()).toBe(true);

    flow.next({ transactions: [transfer] });

    expect(flow.result.current.disputeCaseId.isSome()).toBe(true);
    expect(flow.result.current).not.toHaveProperty("victimAccountMembershipId");
  });

  test("changes the victim once the draft exists, without the previous victim's card transactions", () => {
    const flow = setup();
    startReport(flow, { victim: "member-1", transactions: [card, transfer] });
    flow.previous();
    flow.previous();
    expect(flow.result.current.step).toBe("Victim");

    flow.next({ victimAccountMembershipId: "member-2" });

    expect(flow.result.current.step).toBe("Transactions");
    expect(flow.result.current.values.victimAccountMembershipId).toBe("member-2");
    expect(flow.result.current.values.transactions).toEqual([transfer]);
    expect(flow.callNames()).toEqual(["draft"]);

    flow.next({ transactions: [transfer] });

    expect(flow.result.current.error.isNone()).toBe(true);
    expect(flow.calls.at(-1)).toEqual({
      name: "update",
      input: expect.objectContaining({
        transactionIds: ["transfer-1"],
        victimAccountMembershipId: "member-2",
      }),
    });
  });

  test("leaves no transaction selected when the previous victim only had card transactions", () => {
    const flow = setup();
    startReport(flow, { victim: "member-1", transactions: [card] });
    flow.previous();
    flow.previous();

    flow.next({ victimAccountMembershipId: "member-2" });

    expect(flow.result.current.step).toBe("Transactions");
    expect(flow.result.current.values.transactions).toEqual([]);
    expect(flow.callNames()).toEqual(["draft"]);
  });

  test("clears the previous victim's card answers when the victim changes", () => {
    const flow = setup();
    startReport(flow, { victim: "member-1", transactions: [card, transfer] });
    flow.next(incident);
    flow.next({ isLostOrStolen: true, lostOrStolenNoticedAt: "2026-11-01" });
    goBackTo(flow, "Victim");

    flow.next({ victimAccountMembershipId: "member-2" });

    expect(flow.result.current.values).toMatchObject(incident);
    expect(flow.result.current.values.isLostOrStolen).toBeUndefined();
    expect(flow.result.current.values.lostOrStolenNoticedAt).toBeUndefined();
  });

  test("clears the previous victim's card answers when the victim changes with only transfers selected", () => {
    const flow = setup();
    startReport(flow, { victim: "member-1", transactions: [card, transfer] });
    flow.next(incident);
    flow.next({ isLostOrStolen: true, lostOrStolenNoticedAt: "2026-11-01" });
    goBackTo(flow, "Transactions");
    flow.next({ transactions: [transfer] });
    goBackTo(flow, "Victim");

    flow.next({ victimAccountMembershipId: "member-2" });

    expect(flow.result.current.values.transactions).toEqual([transfer]);
    expect(flow.result.current.values.isLostOrStolen).toBeUndefined();
    expect(flow.result.current.values.lostOrStolenNoticedAt).toBeUndefined();
  });

  test("sends the new victim's card without the previous victim's card answers", () => {
    const flow = setup({
      transactions: [
        ...seededTransactions(),
        {
          id: "card-2",
          accountId: "account-1",
          type: "CardOutDebit",
          cardholderAccountMembershipId: "member-2",
        },
      ],
    });
    startReport(flow, { victim: "member-1", transactions: [card] });
    flow.next(incident);
    flow.next({
      isLostOrStolen: true,
      lostOrStolenNoticedAt: "2026-11-01",
      hasContactedMerchant: true,
      hasFiledPoliceComplaint: true,
    });
    goBackTo(flow, "Victim");

    flow.next({ victimAccountMembershipId: "member-2" });
    flow.next({ transactions: [createFakeTransaction("card-2", "CardOutDebit")] });

    expect(flow.calls.at(-1)).toEqual({
      name: "update",
      input: expect.objectContaining({
        transactionIds: ["card-2"],
        fraudDetails: expect.objectContaining({ hasFiledPoliceComplaint: true }),
        fraudCardDetails: {
          isLostOrStolen: null,
          lostOrStolenNoticedAt: null,
          hasContactedMerchant: null,
        },
      }),
    });
  });

  test("keeps the selection when the victim stays the same", () => {
    const flow = setup();
    startReport(flow, { victim: "member-1", transactions: [card, transfer] });
    flow.previous();
    flow.previous();

    flow.next({ victimAccountMembershipId: "member-1" });

    expect(flow.result.current.values.transactions).toEqual([card, transfer]);
  });

  test("sends the victim on a transfer-only case", () => {
    const flow = setup();
    startReport(flow, { victim: "member-2", transactions: [transfer] });

    expect(flow.calls).toEqual([
      {
        name: "draft",
        input: { transactionIds: ["transfer-1"], victimAccountMembershipId: "member-2" },
      },
    ]);
  });
});

describe("submit", () => {
  test("goes back from the review step to the documents step with the values kept, without calling the API", () => {
    const flow = setup();
    startReport(flow, { victim: "member-1", transactions: [card] });
    flow.next(incident);
    flow.next({ isLostOrStolen: true });
    flow.next();
    const { values } = flow.result.current;
    const callsBefore = flow.callNames();

    flow.previous();

    expect(flow.result.current.step).toBe("Documents");
    expect(flow.result.current.values).toEqual(values);
    expect(flow.callNames()).toEqual(callsBefore);
  });

  test("stays on the review step and exposes an error when the submit fails, then retries on Next", () => {
    const error = new Error("Network error");
    const flow = setup();
    startReport(flow, { victim: "member-1", transactions: [card] });
    flow.next(incident);
    flow.next();
    flow.next();
    vi.spyOn(flow.fake, "submit").mockReturnValueOnce(
      Future.value(Result.Error({ kind: "error" as const, error })),
    );

    flow.next();

    expect(flow.result.current.step).toBe("Review");
    expect(flow.result.current.error.toUndefined()).toEqual({ kind: "error", error });
    expect(flow.result.current.errorCall.toUndefined()).toBe("Submit");

    flow.next();

    expect(flow.result.current.step).toBe("Submitted");
    expect(flow.callNames()).toEqual(["draft", "update", "update", "submit", "submit"]);
  });

  test("submits on the review step and keeps the case ID for the submitted step", () => {
    const flow = setup();
    startReport(flow, { victim: "member-1", transactions: [card] });
    const disputeCaseId = flow.result.current.disputeCaseId.toUndefined();
    flow.next(incident);
    flow.next();
    flow.next();
    expect(flow.result.current.step).toBe("Review");

    flow.next();

    expect(flow.result.current.step).toBe("Submitted");
    expect(flow.calls.at(-1)).toEqual({ name: "submit", input: { disputeCaseId } });
    expect(flow.result.current.disputeCaseId.toUndefined()).toBe(disputeCaseId);

    flow.previous();
    flow.next();
    expect(flow.result.current.step).toBe("Submitted");
    expect(flow.callNames()).toEqual(["draft", "update", "update", "submit"]);
  });
});

const rejected = <Rejection extends FraudReportRejection>(rejection: Rejection) =>
  Future.value(Result.Error({ kind: "rejection" as const, rejection }));

const notFound = () =>
  rejected({
    __typename: "DisputeCaseNotFoundRejection",
    disputeCaseId: "case-1",
    message: "",
  });

const outsideReportingWindow = () =>
  rejected({
    __typename: "DisputeCaseTransactionsOutsideReportingWindowRejection",
    message: "",
    transactions: [{ transactionId: "card-1", reportingWindowEndedAt: "2026-01-01T00:00:00.000Z" }],
  });

const expectRejection = (flow: Flow, rejection: Partial<FraudReportRejection>) => {
  expect(flow.result.current.error.toUndefined()).toEqual({
    kind: "rejection",
    rejection: expect.objectContaining(rejection),
  });
};

const DAY_MS = 24 * 60 * 60 * 1000;

describe("rejections", () => {
  test.each<{
    name: string;
    transactions: FakeTransaction[];
    selection: FraudReportTransaction[];
    fixedSelection: FraudReportTransaction[];
    rejection: Partial<FraudReportRejection>;
  }>([
    {
      name: "a transaction isn't found",
      transactions: seededTransactions(),
      selection: [createFakeTransaction("unknown", "CardOutDebit")],
      fixedSelection: [card],
      rejection: { __typename: "DisputeCaseTransactionsNotFoundRejection" },
    },
    {
      name: "the selection has too many transactions",
      transactions: seededTransactions(),
      selection: Array.from({ length: 101 }, (_, index) =>
        createFakeTransaction(`card-${index}`, "CardOutDebit"),
      ),
      fixedSelection: [card],
      rejection: {
        __typename: "DisputeCaseTransactionsLimitExceededRejection",
        maxTransactionCount: 100,
      },
    },
    {
      name: "a transaction can't be reported",
      transactions: [
        {
          id: "card-1",
          accountId: "account-1",
          type: "CardOutDebit",
          cardholderAccountMembershipId: "member-1",
          notReportableReason: "TransactionTypeNotReportable",
        },
        { id: "transfer-1", accountId: "account-1", type: "SepaCreditTransferOut" },
      ],
      selection: [card],
      fixedSelection: [transfer],
      rejection: { __typename: "DisputeCaseTransactionsNotReportableRejection" },
    },
    {
      name: "a transaction is outside its reporting window",
      transactions: [
        {
          id: "card-1",
          accountId: "account-1",
          type: "CardOutDebit",
          cardholderAccountMembershipId: "member-1",
        },
        {
          id: "transfer-1",
          accountId: "account-1",
          type: "SepaCreditTransferOut",
          reportingWindowEndsAt: "2020-01-01T00:00:00.000Z",
        },
      ],
      selection: [card, transfer],
      fixedSelection: [card],
      rejection: {
        __typename: "DisputeCaseTransactionsOutsideReportingWindowRejection",
        transactions: [
          { transactionId: "transfer-1", reportingWindowEndedAt: "2020-01-01T00:00:00.000Z" },
        ],
      },
    },
    {
      name: "the transactions belong to several accounts",
      transactions: [
        ...seededTransactions(),
        { id: "transfer-2", accountId: "account-2", type: "SepaCreditTransferOut" },
      ],
      selection: [transfer, createFakeTransaction("transfer-2", "SepaCreditTransferOut")],
      fixedSelection: [transfer],
      rejection: { __typename: "DisputeCaseMultipleAccountsRejection" },
    },
    {
      name: "the cards belong to several cardholders",
      transactions: [
        ...seededTransactions(),
        {
          id: "card-2",
          accountId: "account-1",
          type: "CardOutDebit",
          cardholderAccountMembershipId: "member-2",
        },
      ],
      selection: [card, createFakeTransaction("card-2", "CardOutDebit")],
      fixedSelection: [card],
      rejection: { __typename: "DisputeCaseMultipleCardHoldersRejection" },
    },
  ])(
    "keeps the user on the transactions step when $name, until a fixed selection is sent",
    ({ transactions, selection, fixedSelection, rejection }) => {
      const flow = setup({ transactions });
      startReport(flow, { victim: "member-2", transactions: selection });

      expect(flow.result.current.step).toBe("Transactions");
      expectRejection(flow, rejection);
      expect(flow.result.current.values.transactions).toEqual(selection);

      flow.next({ transactions: fixedSelection });

      expect(flow.result.current.step).toBe("Incident");
      expect(flow.result.current.error.isNone()).toBe(true);
    },
  );

  test("goes back to the victim step when the victim isn't found before the draft", () => {
    const flow = setup();
    startReport(flow, { victim: "member-unknown", transactions: [transfer] });

    expect(flow.result.current.step).toBe("Victim");
    expectRejection(flow, { __typename: "AccountMembershipNotFoundRejection" });
    expect(flow.result.current.values).toEqual({
      victimAccountMembershipId: "member-unknown",
      transactions: [transfer],
    });

    flow.next({ victimAccountMembershipId: "member-2" });
    flow.next({ transactions: [transfer] });

    expect(flow.result.current.step).toBe("Incident");
    expect(flow.result.current.error.isNone()).toBe(true);
  });

  test("goes back to the transactions step when a transaction can no longer be reported", () => {
    const flow = setup();
    startReport(flow, { victim: "member-1", transactions: [card] });
    vi.spyOn(flow.fake, "update").mockReturnValueOnce(
      rejected({
        __typename: "DisputeCaseTransactionsNotReportableRejection",
        message: "Some transactions can't be reported",
        transactions: [{ transactionId: "card-1", reason: "TransactionStatusNotReportable" }],
      }),
    );

    flow.next(incident);

    expect(flow.result.current.step).toBe("Transactions");
    expectRejection(flow, { __typename: "DisputeCaseTransactionsNotReportableRejection" });
    expect(flow.result.current.values).toMatchObject(incident);
  });

  test("goes back to the transactions step when details don't apply to the selection", () => {
    const flow = setup();
    startReport(flow, { victim: "member-1", transactions: [card] });
    vi.spyOn(flow.fake, "update").mockReturnValueOnce(
      rejected({
        __typename: "DisputeCaseDetailsNotApplicableRejection",
        message: "Some details don't apply to this case",
        fields: [{ path: ["fraudCardDetails"] }],
      }),
    );

    flow.next(incident);

    expect(flow.result.current.step).toBe("Transactions");
    expectRejection(flow, { __typename: "DisputeCaseDetailsNotApplicableRejection" });
  });

  test("goes back to the incident step when the submitted case is incomplete", () => {
    const flow = setup();
    startReport(flow, { victim: "member-1", transactions: [card] });
    flow.next();
    flow.next();
    flow.next();
    flow.next();

    expect(flow.callNames().at(-1)).toBe("submit");
    expect(flow.result.current.step).toBe("Incident");
    expectRejection(flow, {
      __typename: "DisputeCaseIncompleteRejection",
      missingFields: [{ path: ["fraudDetails"] }],
    });

    flow.next(incident);
    expect(flow.result.current.step).toBe("Card");
    expect(flow.result.current.error.isNone()).toBe(true);
  });

  test.each([
    { reportedReason: "Manipulated", detailsSteps: ["Fraudster", "Card"], step: "Fraudster" },
    { reportedReason: "Unauthorized", detailsSteps: ["Card"], step: "Incident" },
  ] as const)(
    "sends missing fraudster answers to $step when the report goes through $detailsSteps",
    ({ reportedReason, detailsSteps, step }) => {
      const flow = setup();
      startReport(flow, { victim: "member-1", transactions: [card] });
      flow.next({ ...incident, reportedReason });
      for (const detailsStep of detailsSteps) {
        expect(flow.result.current.step).toBe(detailsStep);
        flow.next();
      }
      flow.next();
      expect(flow.result.current.step).toBe("Review");
      vi.spyOn(flow.fake, "submit").mockReturnValueOnce(
        rejected({
          __typename: "DisputeCaseIncompleteRejection",
          message: "The case is incomplete",
          missingFields: [{ path: ["fraudDetails", "fraudsterChannels"] }],
        }),
      );

      flow.next();

      expect(flow.result.current.step).toBe(step);
      expectRejection(flow, { __typename: "DisputeCaseIncompleteRejection" });
    },
  );

  test("goes to the submitted step, with no error, when the case was submitted elsewhere", () => {
    const flow = setup();
    startReport(flow, { victim: "member-1", transactions: [card] });
    flow.next(incident);
    const disputeCaseId = flow.result.current.disputeCaseId.getOr("");
    act(() => {
      flow.fake.submit({ disputeCaseId });
    });

    flow.next({ isLostOrStolen: true });

    expect(flow.callNames().at(-1)).toBe("update");
    expect(flow.result.current.step).toBe("Submitted");
    expect(flow.result.current.error.isNone()).toBe(true);
    expect(flow.result.current.disputeCaseId.toUndefined()).toBe(disputeCaseId);
  });

  test.each<{
    name: string;
    config?: Partial<FakeFraudReportApiConfig>;
    run: (flow: Flow) => void;
    rejection: Partial<FraudReportRejection>;
  }>([
    {
      name: "a transaction is outside its reporting window",
      config: {
        transactions: [
          {
            id: "transfer-1",
            accountId: "account-1",
            type: "SepaCreditTransferOut",
            reportingWindowEndsAt: "2020-01-01T00:00:00.000Z",
          },
        ],
      },
      run: flow => startReport(flow, { victim: "member-2", transactions: [transfer] }),
      rejection: { __typename: "DisputeCaseTransactionsOutsideReportingWindowRejection" },
    },
    {
      name: "a transaction is already reported",
      config: { alreadyReported: [{ transactionId: "card-1", disputeCaseId: null }] },
      run: flow => {
        startReport(flow, { victim: "member-1", transactions: [card] });
        flow.next(incident);
        flow.next();
        flow.next();
        flow.next();
      },
      rejection: { __typename: "DisputeCaseTransactionsAlreadyReportedRejection" },
    },
    {
      name: "the case isn't found",
      run: flow => {
        startReport(flow, { victim: "member-1", transactions: [card] });
        vi.spyOn(flow.fake, "update").mockReturnValueOnce(
          rejected({
            __typename: "DisputeCaseNotFoundRejection",
            message: "Dispute case not found",
            disputeCaseId: flow.result.current.disputeCaseId.getOr(""),
          }),
        );
        flow.next(incident);
      },
      rejection: { __typename: "DisputeCaseNotFoundRejection" },
    },
  ])("ends the report on the rejected step when $name", ({ config, run, rejection }) => {
    const flow = setup(config);
    run(flow);

    expect(flow.result.current.step).toBe("Rejected");
    expectRejection(flow, rejection);
  });

  test("goes back to the transactions step when one of the selected transactions is already reported, even if the saved case lists no transactions", () => {
    const flow = setup({ alreadyReported: [{ transactionId: "card-1", disputeCaseId: null }] });
    startReport(flow, { victim: "member-1", transactions: [card, transfer] });
    flow.next(incident);

    const { update } = flow.fake;
    const savedWithoutTransactions = vi
      .spyOn(flow.fake, "update")
      .mockImplementationOnce(input =>
        update(input).mapOk(saved => ({ ...saved, transactions: [] })),
      );
    flow.next();
    flow.next();
    flow.next();

    expect(savedWithoutTransactions).toHaveBeenCalledTimes(1);
    expect(flow.callNames().at(-1)).toBe("submit");
    expect(flow.result.current.step).toBe("Transactions");
    expectRejection(flow, {
      __typename: "DisputeCaseTransactionsAlreadyReportedRejection",
      transactions: [{ transactionId: "card-1", disputeCaseId: null }],
    });
    expect(flow.result.current.values.transactions).toEqual([card, transfer]);

    flow.next({ transactions: [transfer] });
    flow.next();
    flow.next();
    flow.next();
    flow.next();

    expect(flow.result.current.step).toBe("Submitted");
  });

  test("goes back to the victim step when the victim isn't found once the draft exists", () => {
    const flow = setup({
      transactions: [
        ...seededTransactions(),
        { id: "transfer-2", accountId: "account-2", type: "SepaCreditTransferOut" },
      ],
    });
    startReport(flow, { victim: "member-2", transactions: [transfer] });
    flow.previous();
    flow.next({ transactions: [createFakeTransaction("transfer-2", "SepaCreditTransferOut")] });

    expect(flow.result.current.step).toBe("Victim");
    expectRejection(flow, { __typename: "AccountMembershipNotFoundRejection" });
  });

  test("ends the report on the rejected step when the draft expired", () => {
    let date = new Date("2026-11-26T10:00:00.000Z");
    const flow = setup({ now: () => date });
    startReport(flow, { victim: "member-1", transactions: [card] });
    date = new Date(date.getTime() + (DRAFT_LIFETIME_DAYS + 1) * DAY_MS);

    flow.next(incident);

    expect(flow.result.current.step).toBe("Rejected");
    expectRejection(flow, {
      __typename: "DisputeCaseWrongStatusRejection",
      currentStatus: "Expired",
    });
  });

  test("stays on the rejected step with the values and the rejection, calling nothing", () => {
    const flow = setup({ alreadyReported: [{ transactionId: "card-1", disputeCaseId: null }] });
    startReport(flow, { victim: "member-1", transactions: [card] });
    flow.next(incident);
    flow.next();
    flow.next();
    flow.next();
    const { values, error } = flow.result.current;
    const callsBefore = flow.callNames();

    flow.previous();
    flow.next({ transactions: [transfer] });

    expect(flow.result.current.step).toBe("Rejected");
    expect(flow.result.current.values).toEqual(values);
    expect(flow.result.current.error).toEqual(error);
    expect(flow.callNames()).toEqual(callsBefore);
  });
});

describe("errors", () => {
  test("stays on the step and exposes an error, cleared when going back", () => {
    const error = new Error("Network error");
    const flow = setup();
    vi.spyOn(flow.fake, "draft").mockReturnValue(
      Future.value(Result.Error({ kind: "error" as const, error })),
    );
    startReport(flow, { victim: "member-1", transactions: [card] });

    expect(flow.result.current.step).toBe("Transactions");
    expect(flow.result.current.error.toUndefined()).toEqual({ kind: "error", error });
    expect(flow.result.current.errorCall.toUndefined()).toBe("Save");
    expect(flow.result.current.saving).toBe(false);

    flow.previous();
    expect(flow.result.current.error.isNone()).toBe(true);
    expect(flow.result.current.errorCall.isNone()).toBe(true);
  });

  test("exposes the same error object across re-renders", () => {
    const flow = setup();
    vi.spyOn(flow.fake, "draft").mockReturnValue(
      Future.value(Result.Error({ kind: "error" as const, error: new Error("Network error") })),
    );
    startReport(flow, { victim: "member-1", transactions: [card] });
    const error = flow.result.current.error.toUndefined();

    flow.rerender();

    expect(error).toBeDefined();
    expect(flow.result.current.error.toUndefined()).toBe(error);
  });

  test.each([
    { name: "a network error", error: new Error("Network error") },
    { name: "a FORBIDDEN error", error: new Error("FORBIDDEN") },
  ])("stays on the step and keeps the form on $name, then retries on Next", ({ error }) => {
    const flow = setup();
    startReport(flow, { victim: "member-1", transactions: [card] });
    flow.next(incident);
    vi.spyOn(flow.fake, "update").mockReturnValueOnce(
      Future.value(Result.Error({ kind: "error" as const, error })),
    );

    flow.next({ isLostOrStolen: true });

    expect(flow.result.current.step).toBe("Card");
    expect(flow.result.current.error.toUndefined()).toEqual({ kind: "error", error });
    expect(flow.result.current.errorCall.toUndefined()).toBe("Save");
    expect(flow.result.current.values).toMatchObject({ ...incident, isLostOrStolen: true });

    flow.next({ isLostOrStolen: true });

    expect(flow.result.current.step).toBe("Documents");
    expect(flow.result.current.error.isNone()).toBe(true);
  });

  test("stays on the step and keeps the form on a BAD_USER_INPUT error, then retries on Next", () => {
    const flow = setup();
    startReport(flow, { victim: "member-1", transactions: [card, card] });

    expect(flow.result.current.step).toBe("Transactions");
    expect(flow.result.current.error.toUndefined()).toEqual({
      kind: "error",
      error: expect.objectContaining({ message: expect.stringContaining("BAD_USER_INPUT") }),
    });
    expect(flow.result.current.values.transactions).toEqual([card, card]);

    flow.next({ transactions: [card] });

    expect(flow.result.current.step).toBe("Incident");
  });
});

const expectReset = (flow: Flow) => {
  expect(flow.result.current).toMatchObject({ step: "Intro", values: { transactions: [] } });
  expect(flow.result.current.disputeCaseId.isNone()).toBe(true);
  expect(flow.result.current.error.isNone()).toBe(true);
};

const getStatus = (flow: Flow, disputeCaseId = "") => {
  let status: string | undefined;
  flow.fake.getCase({ disputeCaseId }).onResolve(result => {
    status = result
      .toOption()
      .flatMap(item => item)
      .toUndefined()?.statusInfo.status;
  });
  return status;
};

describe("cancel", () => {
  test("leaves without calling the API before the draft exists", () => {
    const flow = setup();
    flow.next();
    flow.next({ victimAccountMembershipId: "member-1" });

    flow.cancel();

    expect(flow.callNames()).toEqual([]);
    expect(flow.onExit).toHaveBeenCalledTimes(1);
    expectReset(flow);
  });

  test("cancels the draft through the adapter, then leaves", () => {
    const flow = setup();
    startReport(flow, { victim: "member-1", transactions: [card] });
    flow.next(incident);
    const disputeCaseId = flow.result.current.disputeCaseId.toUndefined();

    flow.cancel();

    expect(getStatus(flow, disputeCaseId)).toBe("Canceled");
    expect(flow.calls.at(-1)).toEqual({ name: "cancel", input: { disputeCaseId } });
    expect(flow.onExit).toHaveBeenCalledTimes(1);
    expectReset(flow);
    expect(flow.result.current.saving).toBe(false);
  });

  test("leaves without calling the API, keeping the draft, when the adapter has no cancel", () => {
    const flow = setup({}, { withCancel: false });
    startReport(flow, { victim: "member-1", transactions: [card] });
    flow.next(incident);
    const disputeCaseId = flow.result.current.disputeCaseId.toUndefined();

    flow.cancel();

    expect(flow.callNames()).toEqual(["draft", "update"]);
    expect(getStatus(flow, disputeCaseId)).toBe("Draft");
    expect(flow.onExit).toHaveBeenCalledTimes(1);
    expectReset(flow);
    expect(flow.result.current.saving).toBe(false);
  });

  test("leaves when the draft was already canceled", () => {
    const flow = setup();
    startReport(flow, { victim: "member-1", transactions: [card] });
    flow.result.current.disputeCaseId.tapSome(disputeCaseId => {
      flow.fake.cancel({ disputeCaseId });
    });

    flow.cancel();

    expect(flow.callNames()).toEqual(["draft", "cancel"]);
    expect(flow.onExit).toHaveBeenCalledTimes(1);
    expectReset(flow);
  });

  test("moves to the submitted step without an error when the case was submitted elsewhere", () => {
    const flow = setup();
    startReport(flow, { victim: "member-1", transactions: [card] });
    flow.next(incident);
    flow.result.current.disputeCaseId.tapSome(disputeCaseId => {
      flow.fake.submit({ disputeCaseId });
    });

    flow.cancel();

    expect(flow.result.current.step).toBe("Submitted");
    expect(flow.result.current.error.isNone()).toBe(true);
    expect(flow.onExit).not.toHaveBeenCalled();
  });

  test("leaves when the draft expired", () => {
    let date = new Date("2026-11-26T10:00:00.000Z");
    const flow = setup({ now: () => date });
    startReport(flow, { victim: "member-1", transactions: [card] });
    date = new Date(date.getTime() + (DRAFT_LIFETIME_DAYS + 1) * DAY_MS);

    flow.cancel();

    expect(flow.callNames()).toEqual(["draft", "cancel"]);
    expect(flow.onExit).toHaveBeenCalledTimes(1);
    expectReset(flow);
  });

  test("leaves when the case isn't found", () => {
    const flow = setup();
    startReport(flow, { victim: "member-1", transactions: [card] });
    vi.spyOn(flow.fake, "cancel").mockReturnValueOnce(
      rejected({
        __typename: "DisputeCaseNotFoundRejection",
        disputeCaseId: "case-1",
        message: "",
      }),
    );

    flow.cancel();

    expect(flow.onExit).toHaveBeenCalledTimes(1);
    expectReset(flow);
  });

  test.each([
    { name: "a network error", error: new Error("Network error") },
    { name: "a FORBIDDEN error", error: new Error("FORBIDDEN") },
  ])("stays on the step and keeps the form on $name, then retries", ({ error }) => {
    const flow = setup();
    startReport(flow, { victim: "member-1", transactions: [card] });
    flow.next(incident);
    const disputeCaseId = flow.result.current.disputeCaseId.toUndefined();
    vi.spyOn(flow.fake, "cancel").mockReturnValueOnce(
      Future.value(Result.Error({ kind: "error" as const, error })),
    );

    flow.cancel();

    expect(flow.result.current.step).toBe("Card");
    expect(flow.result.current.error.toUndefined()).toEqual({ kind: "error", error });
    expect(flow.result.current.errorCall.toUndefined()).toBe("Cancel");
    expect(flow.result.current.values).toMatchObject(incident);
    expect(flow.onExit).not.toHaveBeenCalled();

    flow.cancel();

    expect(getStatus(flow, disputeCaseId)).toBe("Canceled");
    expect(flow.result.current.error.isNone()).toBe(true);
    expect(flow.onExit).toHaveBeenCalledTimes(1);
  });

  test("does nothing while a call is pending", () => {
    const flow = setup();
    startReport(flow, { victim: "member-1", transactions: [card] });
    vi.spyOn(flow.fake, "update").mockReturnValueOnce(Future.make(() => {}));
    flow.next(incident);

    flow.cancel();

    expect(flow.callNames()).toEqual(["draft", "update"]);
    expect(flow.onExit).not.toHaveBeenCalled();
  });

  test("doesn't leave when the cancel ends after the flow is gone", () => {
    const flow = setup();
    startReport(flow, { victim: "member-1", transactions: [card] });
    let resolve: (value: Result<FraudReportCase, never>) => void = () => {};
    vi.spyOn(flow.fake, "cancel").mockReturnValueOnce(
      Future.make(resolver => {
        resolve = resolver;
      }),
    );

    flow.cancel();
    flow.unmount();
    resolve(Result.Ok({} as FraudReportCase));

    expect(flow.callNames()).toEqual(["draft", "cancel"]);
    expect(flow.onExit).not.toHaveBeenCalled();
  });

  test("clears the last error and does nothing else while a cancel is pending", () => {
    const flow = setup();
    startReport(flow, { victim: "member-1", transactions: [card] });
    vi.spyOn(flow.fake, "cancel")
      .mockReturnValueOnce(
        Future.value(Result.Error({ kind: "error" as const, error: new Error("Network error") })),
      )
      .mockReturnValueOnce(Future.make(() => {}));
    flow.cancel();

    flow.cancel();
    flow.cancel();
    flow.next(incident);

    expect(flow.callNames()).toEqual(["draft", "cancel", "cancel"]);
    expect(flow.result.current.saving).toBe(true);
    expect(flow.result.current.error.isNone()).toBe(true);
    expect(flow.onExit).not.toHaveBeenCalled();
  });

  test.each([
    {
      name: "submitted",
      config: {},
      step: "Submitted",
    },
    {
      name: "rejected",
      config: { alreadyReported: [{ transactionId: "card-1", disputeCaseId: null }] },
      step: "Rejected",
    },
  ])("leaves the $name step without calling the API", ({ config, step }) => {
    const flow = setup(config);
    startReport(flow, { victim: "member-1", transactions: [card] });
    flow.next(incident);
    flow.next({ isLostOrStolen: true });
    flow.next();
    flow.next();
    expect(flow.result.current.step).toBe(step);
    const callsBefore = flow.callNames();

    flow.cancel();

    expect(flow.callNames()).toEqual(callsBefore);
    expect(flow.onExit).toHaveBeenCalledTimes(1);
    expectReset(flow);
  });
});

const getOfferedId = (flow: Flow) =>
  flow.result.current.resumable
    .toOption()
    .flatMap(draft => draft)
    .map(({ id }) => id)
    .toUndefined();

const fromCard: FraudReportResumeFrom = { accountId: "account-1", transactionIds: ["card-1"] };

// A draft left by an earlier visit, with the incident answered
const leaveDraft = () => {
  const earlier = setup();
  startReport(earlier, { victim: "member-1", transactions: [card] });
  earlier.next(incident);
  return earlier;
};

describe("resume", () => {
  test("starts a new report without looking for drafts when it isn't opened from a transaction", () => {
    const flow = setup();

    expect(flow.result.current.resumable.isNotAsked()).toBe(true);
    expect(flow.callNames()).toEqual([]);

    flow.next();

    expect(flow.result.current.resumable.isNotAsked()).toBe(true);
  });

  test("starts a new report when the transactions have no draft", () => {
    const flow = setup({}, { resumeFrom: fromCard });

    expect(flow.calls).toEqual([{ name: "findDrafts", input: fromCard }]);
    expect(getOfferedId(flow)).toBeUndefined();
    expect(flow.result.current.step).toBe("Intro");
  });

  test("offers the draft and resumes it, prefilled, on its first unanswered step", () => {
    const earlier = leaveDraft();
    const disputeCaseId = earlier.result.current.disputeCaseId.toUndefined();
    const flow = setup({}, { fake: earlier.fake, resumeFrom: fromCard });

    expect(getOfferedId(flow)).toBe(disputeCaseId);

    flow.resume();

    expect(flow.result.current.step).toBe("Card");
    expect(flow.result.current.values).toMatchObject({ transactions: [card], ...incident });
    expect(flow.result.current.disputeCaseId.toUndefined()).toBe(disputeCaseId);
    expect(getOfferedId(flow)).toBeUndefined();

    flow.next({ isLostOrStolen: true });

    expect(flow.callNames()).toEqual(["findDrafts", "update"]);
    expect(flow.calls.at(-1)?.input).not.toHaveProperty("transactionIds");
    expect(flow.result.current.step).toBe("Documents");
  });

  test("resumes on the transactions step when the draft doesn't hold every start transaction", () => {
    const earlier = leaveDraft();
    const disputeCaseId = earlier.result.current.disputeCaseId.toUndefined();
    const flow = setup(
      {},
      {
        fake: earlier.fake,
        resumeFrom: { accountId: "account-1", transactionIds: ["card-1", "transfer-1"] },
      },
    );

    flow.resume();

    expect(flow.result.current.step).toBe("Transactions");
    expect(flow.result.current.values).toMatchObject({ transactions: [card], ...incident });

    flow.next({ transactions: [card, transfer] });

    expect(flow.calls.at(-1)).toMatchObject({
      name: "update",
      input: { disputeCaseId, transactionIds: ["card-1", "transfer-1"] },
    });
  });

  test("offers the latest draft when there are several", () => {
    const fake = leaveDraft().fake;
    const later = setup({}, { fake });
    startReport(later, { victim: "member-1", transactions: [card] });
    const latestId = later.result.current.disputeCaseId.toUndefined();

    const flow = setup({}, { fake, resumeFrom: fromCard });

    expect(getOfferedId(flow)).toBe(latestId);
  });

  test("starts over: cancels the old draft and starts a new report", () => {
    const earlier = leaveDraft();
    const disputeCaseId = earlier.result.current.disputeCaseId.toUndefined();
    const flow = setup({}, { fake: earlier.fake, resumeFrom: fromCard });

    flow.startOver();

    expect(flow.calls.at(-1)).toEqual({ name: "cancel", input: { disputeCaseId } });
    expect(getStatus(flow, disputeCaseId)).toBe("Canceled");
    expect(getOfferedId(flow)).toBeUndefined();
    expect(flow.result.current.step).toBe("Intro");

    startReport(flow, { victim: "member-1", transactions: [card] });

    expect(flow.callNames()).toEqual(["findDrafts", "cancel", "draft"]);
    expect(flow.result.current.disputeCaseId.toUndefined()).not.toBe(disputeCaseId);
  });

  test("starts over without cancel: keeps the old draft and starts a new report", () => {
    const earlier = leaveDraft();
    const disputeCaseId = earlier.result.current.disputeCaseId.toUndefined();
    const flow = setup({}, { fake: earlier.fake, resumeFrom: fromCard, withCancel: false });

    flow.startOver();

    expect(getOfferedId(flow)).toBeUndefined();
    expect(flow.result.current.step).toBe("Intro");
    expect(flow.result.current.saving).toBe(false);

    startReport(flow, { victim: "member-1", transactions: [card] });

    expect(flow.callNames()).toEqual(["findDrafts", "draft"]);
    expect(flow.result.current.disputeCaseId.toUndefined()).not.toBe(disputeCaseId);
    expect(getStatus(flow, disputeCaseId)).toBe("Draft");
  });

  test("waits for the old draft's cancel before starting over", () => {
    const earlier = leaveDraft();
    const disputeCaseId = earlier.result.current.disputeCaseId.toUndefined();
    const flow = setup({}, { fake: earlier.fake, resumeFrom: fromCard });
    vi.spyOn(earlier.fake, "cancel").mockReturnValueOnce(Future.make(() => {}));

    flow.startOver();
    flow.next();
    flow.resume();

    expect(flow.result.current.saving).toBe(true);
    expect(getOfferedId(flow)).toBe(disputeCaseId);
    expect(flow.result.current.step).toBe("Intro");
  });

  test("keeps the offer and exposes the error when the old draft can't be canceled, then retries", () => {
    const error = new Error("Network error");
    const earlier = leaveDraft();
    const disputeCaseId = earlier.result.current.disputeCaseId.toUndefined();
    const flow = setup({}, { fake: earlier.fake, resumeFrom: fromCard });
    vi.spyOn(earlier.fake, "cancel").mockReturnValueOnce(
      Future.value(Result.Error({ kind: "error" as const, error })),
    );

    flow.startOver();

    expect(getOfferedId(flow)).toBe(disputeCaseId);
    expect(flow.result.current.error.toUndefined()).toEqual({ kind: "error", error });
    expect(flow.result.current.errorCall.toUndefined()).toBe("Cancel");
    expect(flow.result.current.saving).toBe(false);
    expect(flow.result.current.step).toBe("Intro");

    flow.startOver();

    expect(getStatus(flow, disputeCaseId)).toBe("Canceled");
    expect(getOfferedId(flow)).toBeUndefined();
    expect(flow.result.current.error.isNone()).toBe(true);
  });

  test("starts over when the old draft is no longer a draft", () => {
    const earlier = leaveDraft();
    const flow = setup({}, { fake: earlier.fake, resumeFrom: fromCard });
    vi.spyOn(earlier.fake, "cancel").mockReturnValueOnce(
      rejected({
        __typename: "DisputeCaseNotFoundRejection",
        disputeCaseId: "case-1",
        message: "",
      }),
    );

    flow.startOver();

    expect(getOfferedId(flow)).toBeUndefined();
    expect(flow.result.current.error.isNone()).toBe(true);
    expect(flow.result.current.step).toBe("Intro");
  });

  test("goes to the submitted step, with no error, when the old draft was submitted elsewhere", () => {
    const earlier = leaveDraft();
    earlier.next({ isLostOrStolen: true });
    const disputeCaseId = earlier.result.current.disputeCaseId.toUndefined();
    const flow = setup({}, { fake: earlier.fake, resumeFrom: fromCard });
    earlier.next();
    earlier.next();
    expect(getStatus(flow, disputeCaseId)).toBe("Submitted");

    flow.startOver();

    expect(flow.result.current.step).toBe("Submitted");
    expect(flow.result.current.error.isNone()).toBe(true);
    expect(flow.result.current.disputeCaseId.toUndefined()).toBe(disputeCaseId);
    expect(getOfferedId(flow)).toBeUndefined();
    expect(flow.result.current.saving).toBe(false);
  });

  test("starts a new report when looking for drafts takes too long", () => {
    vi.useFakeTimers();
    const { fake } = setup();
    const stop = vi.fn();
    vi.spyOn(fake, "findDrafts").mockReturnValueOnce(Future.make(() => stop));
    const flow = setup({}, { fake, resumeFrom: fromCard });

    act(() => {
      vi.advanceTimersByTime(DRAFT_LOOKUP_TIMEOUT_MS - 1);
    });
    expect(flow.result.current.resumable.isLoading()).toBe(true);

    act(() => {
      vi.advanceTimersByTime(1);
    });
    flow.next();

    expect(stop).toHaveBeenCalledTimes(1);
    expect(getOfferedId(flow)).toBeUndefined();
    expect(flow.result.current.step).toBe("Victim");
  });

  test("starts a new report when the drafts can't be read", () => {
    const { fake } = setup();
    vi.spyOn(fake, "findDrafts").mockReturnValueOnce(
      Future.value(Result.Error({ kind: "error" as const, error: new Error("Network error") })),
    );
    const flow = setup({}, { fake, resumeFrom: fromCard });

    expect(flow.result.current.resumable.isDone()).toBe(true);
    expect(getOfferedId(flow)).toBeUndefined();
    expect(flow.result.current.error.isNone()).toBe(true);
  });

  test("waits on the intro while it looks for drafts", () => {
    const earlier = leaveDraft();
    let resolve: (value: Result<FraudReportCase[], never>) => void = () => {};
    vi.spyOn(earlier.fake, "findDrafts").mockReturnValueOnce(
      Future.make(resolver => {
        resolve = resolver;
      }),
    );
    const flow = setup({}, { fake: earlier.fake, resumeFrom: fromCard });

    flow.next();
    expect(flow.result.current.resumable.isLoading()).toBe(true);
    expect(flow.result.current.step).toBe("Intro");

    act(() => {
      resolve(Result.Ok([{ id: "found" } as FraudReportCase]));
    });

    expect(getOfferedId(flow)).toBe("found");
  });

  test("closes the offer when the report starts, keeping the old draft", () => {
    const earlier = leaveDraft();
    const disputeCaseId = earlier.result.current.disputeCaseId.toUndefined();
    const flow = setup({}, { fake: earlier.fake, resumeFrom: fromCard });

    startReport(flow, { victim: "member-1", transactions: [card] });
    const newId = flow.result.current.disputeCaseId.toUndefined();
    flow.resume();
    flow.startOver();

    expect(getOfferedId(flow)).toBeUndefined();
    expect(flow.result.current.disputeCaseId.toUndefined()).toBe(newId);
    expect(flow.callNames()).toEqual(["findDrafts", "draft"]);
    expect(getStatus(flow, disputeCaseId)).toBe("Draft");
  });

  test("doesn't offer a draft found after the user left", () => {
    const earlier = leaveDraft();
    let resolve: (value: Result<FraudReportCase[], never>) => void = () => {};
    vi.spyOn(earlier.fake, "findDrafts").mockReturnValueOnce(
      Future.make(resolver => {
        resolve = resolver;
      }),
    );
    const flow = setup({}, { fake: earlier.fake, resumeFrom: fromCard });

    flow.cancel();
    act(() => {
      resolve(Result.Ok([{ id: "late" } as FraudReportCase]));
    });

    expect(flow.onExit).toHaveBeenCalledTimes(1);
    expect(getOfferedId(flow)).toBeUndefined();
  });

  test("stops looking for drafts when the flow is gone", () => {
    const { fake } = setup();
    const stop = vi.fn();
    vi.spyOn(fake, "findDrafts").mockReturnValueOnce(Future.make(() => stop));
    const flow = setup({}, { fake, resumeFrom: fromCard });

    flow.unmount();

    expect(stop).toHaveBeenCalledTimes(1);
  });
});

describe("documents", () => {
  test("exposes the case's supporting document collection once the draft exists", () => {
    const flow = setup();
    flow.next();
    flow.next({ victimAccountMembershipId: "member-1" });

    expect(flow.result.current.supportingDocumentCollectionId.isNone()).toBe(true);

    flow.next({ transactions: [card] });

    const disputeCaseId = flow.result.current.disputeCaseId.toUndefined() ?? "";
    let collectionId: string | undefined;
    flow.fake.getCase({ disputeCaseId }).onResolve(result => {
      collectionId = result
        .toOption()
        .flatMap(savedCase => savedCase)
        .map(({ supportingDocumentCollection }) => supportingDocumentCollection.id)
        .toUndefined();
    });

    expect(collectionId).toEqual(expect.any(String));
    expect(flow.result.current.supportingDocumentCollectionId.toUndefined()).toBe(collectionId);
  });
});

describe("users who can only report for themselves", () => {
  test("ends the report on the rejected step when their victim isn't found", () => {
    const flow = setup(
      {
        transactions: [
          ...seededTransactions(),
          { id: "transfer-2", accountId: "account-2", type: "SepaCreditTransferOut" },
        ],
      },
      { canReportForOthers: false },
    );
    startReport(flow, { victim: "member-2", transactions: [transfer] });
    flow.previous();
    flow.next({ transactions: [createFakeTransaction("transfer-2", "SepaCreditTransferOut")] });

    expect(flow.result.current.step).toBe("Rejected");
    expectRejection(flow, { __typename: "AccountMembershipNotFoundRejection" });
  });
});

describe("retry", () => {
  test("sends the submit again from the rejected step, with the values kept", () => {
    const flow = setup();
    startReport(flow, { victim: "member-1", transactions: [card] });
    flow.next(incident);
    flow.next();
    flow.next();
    const { values } = flow.result.current;
    vi.spyOn(flow.fake, "submit").mockReturnValueOnce(notFound());
    flow.next();
    expect(flow.result.current.step).toBe("Rejected");

    flow.retry();

    expect(flow.result.current.step).toBe("Submitted");
    expect(flow.result.current.values).toEqual(values);
    expect(flow.result.current.error.isNone()).toBe(true);
    expect(flow.callNames()).toEqual(["draft", "update", "update", "submit", "submit"]);
  });

  test("sends the update again when an update ended the report", () => {
    const flow = setup();
    startReport(flow, { victim: "member-1", transactions: [card] });
    vi.spyOn(flow.fake, "update").mockReturnValueOnce(notFound());
    flow.next(incident);
    expect(flow.result.current.step).toBe("Rejected");

    flow.retry();

    expect(flow.result.current.step).toBe("Card");
    expect(flow.callNames()).toEqual(["draft", "update", "update"]);
    expect(flow.calls.at(-1)?.input).toEqual(flow.calls.at(-2)?.input);
  });

  test("stays on the rejected step when the call is rejected again", () => {
    const flow = setup({ alreadyReported: [{ transactionId: "card-1", disputeCaseId: null }] });
    startReport(flow, { victim: "member-1", transactions: [card] });
    flow.next(incident);
    flow.next();
    flow.next();
    flow.next();
    expect(flow.result.current.step).toBe("Rejected");

    flow.retry();

    expect(flow.result.current.step).toBe("Rejected");
    expectRejection(flow, { __typename: "DisputeCaseTransactionsAlreadyReportedRejection" });
    expect(flow.callNames()).toEqual(["draft", "update", "update", "submit", "submit"]);
  });

  test("shows the call as pending and ignores a second retry until it ends", () => {
    const flow = setup({ delay: 100 });
    vi.useFakeTimers();
    flow.next();
    flow.next({ victimAccountMembershipId: "member-1" });
    vi.spyOn(flow.fake, "draft").mockReturnValueOnce(outsideReportingWindow());
    flow.next({ transactions: [card] });
    expect(flow.result.current.step).toBe("Rejected");

    flow.retry();
    flow.retry();

    expect(flow.result.current.saving).toBe(true);
    expect(flow.callNames()).toEqual(["draft", "draft"]);

    act(() => vi.advanceTimersByTime(100));

    expect(flow.result.current.saving).toBe(false);
    expect(flow.result.current.step).toBe("Incident");
  });

  test("stays on the rejected step and exposes the error when the retry fails, then retries again", () => {
    const error = new Error("Network error");
    const flow = setup();
    startReport(flow, { victim: "member-1", transactions: [card] });
    flow.next(incident);
    flow.next();
    flow.next();
    vi.spyOn(flow.fake, "submit")
      .mockReturnValueOnce(notFound())
      .mockReturnValueOnce(Future.value(Result.Error({ kind: "error" as const, error })));
    flow.next();

    flow.retry();

    expect(flow.result.current.step).toBe("Rejected");
    expect(flow.result.current.error.toUndefined()).toEqual({ kind: "error", error });

    flow.retry();

    expect(flow.result.current.step).toBe("Submitted");
  });

  test("does nothing outside the rejected step", () => {
    const flow = setup();
    startReport(flow, { victim: "member-1", transactions: [card] });

    flow.retry();

    expect(flow.result.current.step).toBe("Incident");
    expect(flow.callNames()).toEqual(["draft"]);
  });
});

describe("events", () => {
  const untilVictimDone: FraudReportEvent[] = [
    { type: "Started" },
    { type: "StepDone", step: "Victim" },
  ];

  const cardOnlyUntilReview: FraudReportEvent[] = [
    ...untilVictimDone,
    { type: "StepDone", step: "Transactions" },
    { type: "StepDone", step: "Incident" },
    { type: "StepDone", step: "Card" },
    { type: "StepDone", step: "Documents" },
  ];

  test("reports the start, each step done and the submit, with nothing about people or money", () => {
    const flow = setup();
    startReport(flow, { victim: "member-1", transactions: [transfer, card] });
    walkToSubmitted(flow, { ...incident, reportedReason: "Manipulated" });

    expect(flow.events()).toEqual([
      ...untilVictimDone,
      { type: "StepDone", step: "Transactions" },
      { type: "StepDone", step: "Incident" },
      { type: "StepDone", step: "Fraudster" },
      { type: "StepDone", step: "Card" },
      { type: "StepDone", step: "Documents" },
      { type: "Submitted", rail: "Mixed" },
    ]);
  });

  test("reports a step each time the user moves on from it", () => {
    const flow = setup();
    startReport(flow, { victim: "member-1", transactions: [card] });
    flow.previous();
    flow.next({ transactions: [card] });

    expect(flow.events()).toEqual([
      ...untilVictimDone,
      { type: "StepDone", step: "Transactions" },
      { type: "StepDone", step: "Transactions" },
    ]);
  });

  test.each([
    { rail: "CardOnly", victim: "member-1", transactions: [card] },
    { rail: "TransferOnly", victim: "member-2", transactions: [transfer] },
    { rail: "Mixed", victim: "member-1", transactions: [transfer, card] },
  ])("reports a $rail report on submit", ({ rail, victim, transactions }) => {
    const flow = setup();
    startReport(flow, { victim, transactions });
    walkToSubmitted(flow);

    expect(flow.events().at(-1)).toEqual({ type: "Submitted", rail });
  });

  test("reports the rejection that ends the report, then the submit sent again from it", () => {
    const flow = setup();
    vi.spyOn(flow.fake, "submit").mockReturnValueOnce(notFound());
    walkToRejected(flow);

    flow.retry();

    expect(flow.events()).toEqual([
      ...cardOnlyUntilReview,
      { type: "Rejected", rejection: "DisputeCaseNotFoundRejection" },
      { type: "Submitted", rail: "CardOnly" },
    ]);
  });

  test("reports the rejection of a draft that ends the report, then the step done when it is sent again", () => {
    const flow = setup();
    vi.spyOn(flow.fake, "draft").mockReturnValueOnce(outsideReportingWindow());
    startReport(flow, { victim: "member-1", transactions: [card] });
    expect(flow.result.current.step).toBe("Rejected");

    flow.retry();

    expect(flow.events()).toEqual([
      ...untilVictimDone,
      { type: "Rejected", rejection: "DisputeCaseTransactionsOutsideReportingWindowRejection" },
      { type: "StepDone", step: "Transactions" },
    ]);
  });

  test("reports the rejection each time the report ends with one", () => {
    const flow = setup();
    vi.spyOn(flow.fake, "draft")
      .mockReturnValueOnce(outsideReportingWindow())
      .mockReturnValueOnce(
        rejected({ __typename: "AccountMembershipNotFoundRejection", message: "", id: "member-1" }),
      )
      .mockReturnValueOnce(outsideReportingWindow());
    startReport(flow, { victim: "member-1", transactions: [card] });
    flow.retry();
    expect(flow.result.current.step).toBe("Victim");

    flow.next({ victimAccountMembershipId: "member-1" });
    flow.next({ transactions: [card] });

    expect(flow.events()).toEqual([
      ...untilVictimDone,
      { type: "Rejected", rejection: "DisputeCaseTransactionsOutsideReportingWindowRejection" },
      { type: "StepDone", step: "Victim" },
      { type: "Rejected", rejection: "DisputeCaseTransactionsOutsideReportingWindowRejection" },
    ]);
  });

  test.each<{ name: string; run: () => Flow; events: FraudReportEvent[] }>([
    {
      name: "the user goes back",
      run: () => {
        const flow = setup();
        startReport(flow, { victim: "member-1", transactions: [card] });
        flow.previous();
        flow.previous();
        return flow;
      },
      events: [...untilVictimDone, { type: "StepDone", step: "Transactions" }],
    },
    {
      name: "the user goes back to the intro and starts again",
      run: () => {
        const flow = setup();
        flow.next();
        flow.previous();
        expect(flow.result.current.step).toBe("Intro");
        flow.next();
        return flow;
      },
      events: [{ type: "Started" }],
    },
    {
      name: "a call fails",
      run: () => {
        const flow = setup();
        vi.spyOn(flow.fake, "draft").mockReturnValue(
          Future.value(Result.Error({ kind: "error" as const, error: new Error("Network error") })),
        );
        startReport(flow, { victim: "member-1", transactions: [card] });
        return flow;
      },
      events: untilVictimDone,
    },
    {
      name: "a rejection sends the user back to a step",
      run: () => {
        const flow = setup();
        startReport(flow, { victim: "member-unknown", transactions: [transfer] });
        expect(flow.result.current.step).toBe("Victim");
        return flow;
      },
      events: untilVictimDone,
    },
    {
      name: "the case was submitted elsewhere",
      run: () => {
        const flow = setup();
        startReport(flow, { victim: "member-1", transactions: [card] });
        flow.next(incident);
        act(() => {
          flow.fake.submit({ disputeCaseId: flow.result.current.disputeCaseId.getOr("") });
        });
        flow.next({ isLostOrStolen: true });
        expect(flow.result.current.step).toBe("Submitted");
        return flow;
      },
      events: [
        ...untilVictimDone,
        { type: "StepDone", step: "Transactions" },
        { type: "StepDone", step: "Incident" },
      ],
    },
    {
      name: "the report is canceled",
      run: () => {
        const flow = setup();
        startReport(flow, { victim: "member-1", transactions: [card] });
        flow.cancel();
        expect(flow.onExit).toHaveBeenCalled();
        return flow;
      },
      events: [...untilVictimDone, { type: "StepDone", step: "Transactions" }],
    },
    {
      name: "a draft is resumed",
      run: () => {
        const flow = setup({}, { fake: leaveDraft().fake, resumeFrom: fromCard });
        flow.resume();
        expect(flow.result.current.step).toBe("Card");
        flow.next({ isLostOrStolen: true });
        return flow;
      },
      events: [{ type: "StepDone", step: "Card" }],
    },
    {
      name: "a resumed draft goes back to the intro and starts again",
      run: () => {
        const flow = setup({}, { fake: leaveDraft().fake, resumeFrom: fromCard });
        flow.resume();
        goBackTo(flow, "Intro");
        expect(flow.result.current.step).toBe("Intro");
        flow.next();
        return flow;
      },
      events: [],
    },
    {
      name: "the user starts over",
      run: () => {
        const flow = setup({}, { fake: leaveDraft().fake, resumeFrom: fromCard });
        flow.startOver();
        expect(flow.calls.at(-1)?.name).toBe("cancel");
        flow.next();
        return flow;
      },
      events: [{ type: "Started" }],
    },
    {
      name: "a retry is rejected again",
      run: () => {
        const flow = setup();
        vi.spyOn(flow.fake, "submit")
          .mockReturnValueOnce(notFound())
          .mockReturnValueOnce(notFound());
        walkToRejected(flow);
        flow.retry();
        expect(flow.result.current.step).toBe("Rejected");
        return flow;
      },
      events: [
        ...cardOnlyUntilReview,
        { type: "Rejected", rejection: "DisputeCaseNotFoundRejection" },
      ],
    },
    {
      name: "a retry fails",
      run: () => {
        const flow = setup();
        vi.spyOn(flow.fake, "submit")
          .mockReturnValueOnce(notFound())
          .mockReturnValueOnce(
            Future.value(
              Result.Error({ kind: "error" as const, error: new Error("Network error") }),
            ),
          );
        walkToRejected(flow);
        flow.retry();
        expect(flow.result.current.error.toUndefined()).toMatchObject({ kind: "error" });
        return flow;
      },
      events: [
        ...cardOnlyUntilReview,
        { type: "Rejected", rejection: "DisputeCaseNotFoundRejection" },
      ],
    },
  ])("reports nothing more when $name", ({ run, events }) => {
    expect(run().events()).toEqual(events);
  });
});

describe("open a saved link", () => {
  const savedLink = (
    disputeCaseId: string | undefined,
    urlStep?: string,
    accountId = "account-1",
  ): FraudReportOpenCase => {
    if (disputeCaseId == null) {
      throw new Error("The draft has no case ID");
    }
    return { accountId, disputeCaseId, urlStep };
  };

  const getOpeningFailure = (flow: Flow) => flow.result.current.openingFailure;

  const closedCase = (statusInfo: FraudReportCase["statusInfo"]): FraudReportCase => ({
    id: "case-closed",
    accountId: "account-1",
    statusInfo,
    transactions: [card],
    fraudDetails: null,
    fraudCardDetails: null,
    fraudTransferDetails: null,
    victimAccountMembershipId: null,
    hasVictim: false,
    externalReference: null,
    supportingDocumentCollection: { id: "collection-closed", status: "Canceled" },
    createdAt: "2026-11-24T10:00:00.000Z",
    updatedAt: "2026-11-24T10:00:00.000Z",
  });

  test("starts on the intro, without reading a case, when there's no saved link", () => {
    const flow = setup();

    expect(flow.result.current.isOpening).toBe(false);
    expect(flow.result.current.step).toBe("Intro");
    expect(flow.callNames()).toEqual([]);
  });

  test("ignores the saved link when an API typed loosely can't read a case", () => {
    const earlier = leaveDraft();
    const flow = setup(
      {},
      {
        fake: earlier.fake,
        resumeFrom: fromCard,
        openCase: savedLink(earlier.result.current.disputeCaseId.toUndefined(), "incident"),
        withGetCase: false,
      },
    );

    expect(flow.result.current.isOpening).toBe(false);
    expect(flow.result.current.step).toBe("Intro");
    expect(flow.callNames()).toEqual(["findDrafts"]);
  });

  test("reads the case once, then opens the link's step with the saved answers", () => {
    const earlier = leaveDraft();
    const disputeCaseId = earlier.result.current.disputeCaseId.toUndefined();
    const flow = setup(
      {},
      { fake: earlier.fake, resumeFrom: fromCard, openCase: savedLink(disputeCaseId, "incident") },
    );

    expect(flow.calls).toEqual([{ name: "getCase", input: { disputeCaseId } }]);
    expect(flow.result.current.isOpening).toBe(false);
    expect(flow.result.current.step).toBe("Incident");
    expect(flow.result.current.movedBy).toBe("Flow");
    expect(flow.result.current.values).toMatchObject({
      victimAccountMembershipId: "member-1",
      transactions: [card],
      ...incident,
    });
    expect(flow.result.current.disputeCaseId.toUndefined()).toBe(disputeCaseId);

    flow.rerender();

    expect(flow.callNames()).toEqual(["getCase"]);
  });

  test("shows the loading state until the case is read", () => {
    const earlier = leaveDraft();
    const getCase = vi.spyOn(earlier.fake, "getCase").mockReturnValueOnce(Future.make(() => {}));
    const flow = setup(
      {},
      {
        fake: earlier.fake,
        openCase: savedLink(earlier.result.current.disputeCaseId.toUndefined()),
      },
    );

    expect(getCase).toHaveBeenCalledTimes(1);
    expect(flow.result.current.isOpening).toBe(true);
    expect(flow.result.current.openingFailure).toBeUndefined();
    expect(flow.result.current.step).toBe("Intro");

    flow.next();

    expect(flow.result.current.step).toBe("Intro");
    expect(flow.events()).toEqual([]);
  });

  test("opens the first step left to answer when the link's step is further, and goes up to it", () => {
    const earlier = leaveDraft();
    const flow = setup(
      {},
      {
        fake: earlier.fake,
        openCase: savedLink(earlier.result.current.disputeCaseId.toUndefined(), "review"),
      },
    );

    expect(flow.result.current.step).toBe("Card");
    expect(flow.goTo("Victim")).toBe(true);
    expect(flow.goTo("Card")).toBe(true);
    expect(flow.goTo("Documents")).toBe(false);
  });

  test("continues the opened draft with updates, not a new draft", () => {
    const earlier = leaveDraft();
    const flow = setup(
      {},
      {
        fake: earlier.fake,
        openCase: savedLink(earlier.result.current.disputeCaseId.toUndefined()),
      },
    );

    flow.next({ isLostOrStolen: false });

    expect(flow.callNames()).toEqual(["getCase", "update"]);
    expect(flow.result.current.step).toBe("Documents");
  });

  test.each<{ statusInfo: FraudReportCase["statusInfo"]; expected: string }>([
    {
      statusInfo: { status: "Expired", expiredAt: "2026-12-01T10:00:00.000Z" },
      expected: "Expired",
    },
    {
      statusInfo: { status: "Canceled", canceledAt: "2026-12-01T10:00:00.000Z" },
      expected: "Canceled",
    },
    {
      statusInfo: { status: "Submitted", submittedAt: "2026-12-01T10:00:00.000Z" },
      expected: "Submitted",
    },
  ])("doesn't reopen a case that is $expected", ({ statusInfo, expected }) => {
    const flow = setup({ cases: [closedCase(statusInfo)] }, { openCase: savedLink("case-closed") });

    expect(getOpeningFailure(flow)).toBe(expected);
    expect(flow.result.current.step).toBe("Intro");
    expect(flow.result.current.disputeCaseId.isNone()).toBe(true);

    flow.next();

    expect(flow.result.current.step).toBe("Intro");
  });

  test("reads a case that doesn't exist, or another account's, as not found", () => {
    const earlier = leaveDraft();
    const disputeCaseId = earlier.result.current.disputeCaseId.toUndefined();

    expect(getOpeningFailure(setup({}, { openCase: savedLink("case-unknown") }))).toBe("NotFound");
    expect(
      getOpeningFailure(
        setup(
          {},
          { fake: earlier.fake, openCase: savedLink(disputeCaseId, undefined, "account-2") },
        ),
      ),
    ).toBe("NotFound");
  });

  test("reads the case again on retry after a load error, never starting a new report", () => {
    const earlier = leaveDraft();
    vi.spyOn(earlier.fake, "getCase").mockReturnValueOnce(
      Future.value(Result.Error({ kind: "error" as const, error: new Error("Network") })),
    );
    const flow = setup(
      {},
      {
        fake: earlier.fake,
        openCase: savedLink(earlier.result.current.disputeCaseId.toUndefined()),
      },
    );

    expect(getOpeningFailure(flow)).toBe("LoadFailed");
    expect(flow.result.current.step).toBe("Intro");

    flow.startNew();
    flow.next();

    expect(getOpeningFailure(flow)).toBe("LoadFailed");
    expect(flow.result.current.step).toBe("Intro");

    flow.retryOpening();

    expect(flow.callNames()).toEqual(["getCase", "getCase"]);
    expect(flow.result.current.step).toBe("Card");
  });

  test("retries only after a load error", () => {
    const flow = setup(
      {
        cases: [closedCase({ status: "Canceled", canceledAt: "2026-12-01T10:00:00.000Z" })],
      },
      { openCase: savedLink("case-closed") },
    );

    flow.retryOpening();

    expect(flow.callNames()).toEqual(["getCase"]);
  });

  test("starts a new report from the intro after a case that can't be reopened", () => {
    const flow = setup(
      { cases: [closedCase({ status: "Expired", expiredAt: "2026-12-01T10:00:00.000Z" })] },
      { openCase: savedLink("case-closed") },
    );

    flow.startNew();

    expect(flow.result.current.isOpening).toBe(false);
    expect(flow.result.current.step).toBe("Intro");

    flow.next();

    expect(flow.result.current.step).toBe("Victim");
    expect(flow.events()).toEqual([{ type: "Started" }]);
  });

  test.each<{ name: string; cases: FraudReportCase[]; disputeCaseId: string }>([
    {
      name: "a submitted case",
      cases: [closedCase({ status: "Submitted", submittedAt: "2026-12-01T10:00:00.000Z" })],
      disputeCaseId: "case-closed",
    },
    { name: "a case not found", cases: [], disputeCaseId: "case-unknown" },
  ])("doesn't start a new report from $name", ({ cases, disputeCaseId }) => {
    const flow = setup({ cases }, { openCase: savedLink(disputeCaseId) });
    const failure = getOpeningFailure(flow);

    flow.startNew();

    expect(getOpeningFailure(flow)).toBe(failure);
  });

  test("forgets a read that ends after the user left with cancel", () => {
    vi.useFakeTimers();
    const earlier = leaveDraft();
    let answer = () => {};
    const getCase = earlier.fake.getCase;
    vi.spyOn(earlier.fake, "getCase").mockImplementationOnce(input =>
      Future.make(resolve => {
        answer = () => getCase(input).onResolve(resolve);
      }),
    );
    const flow = setup(
      {},
      {
        fake: earlier.fake,
        openCase: savedLink(earlier.result.current.disputeCaseId.toUndefined()),
      },
    );

    flow.cancel();
    act(() => answer());
    act(() => vi.advanceTimersByTime(CASE_READ_TIMEOUT_MS));

    expect(flow.onExit).toHaveBeenCalledTimes(1);
    expect(flow.result.current.openingFailure).toBeUndefined();
    expect(flow.result.current.isOpening).toBe(false);
    expect(flow.result.current.step).toBe("Intro");
    expect(flow.result.current.disputeCaseId.isNone()).toBe(true);
  });

  test("offers Try again when the case read doesn't answer", () => {
    vi.useFakeTimers();
    const earlier = leaveDraft();
    vi.spyOn(earlier.fake, "getCase").mockReturnValueOnce(Future.make(() => {}));
    const flow = setup(
      {},
      {
        fake: earlier.fake,
        openCase: savedLink(earlier.result.current.disputeCaseId.toUndefined()),
      },
    );

    act(() => vi.advanceTimersByTime(CASE_READ_TIMEOUT_MS - 1));
    expect(flow.result.current.openingFailure).toBeUndefined();

    act(() => vi.advanceTimersByTime(1));
    expect(flow.result.current.openingFailure).toBe("LoadFailed");

    flow.retryOpening();
    expect(flow.result.current.isOpening).toBe(false);
  });

  test("forgets a read that ends after the report unmounts", () => {
    const earlier = leaveDraft();
    const cancelRead = vi.fn();
    vi.spyOn(earlier.fake, "getCase").mockReturnValueOnce(Future.make(() => cancelRead));
    const flow = setup(
      {},
      {
        fake: earlier.fake,
        openCase: savedLink(earlier.result.current.disputeCaseId.toUndefined()),
      },
    );

    flow.unmount();

    expect(cancelRead).toHaveBeenCalledTimes(1);
  });

  // What each step's Continue sends when the user changes nothing
  const unchanged: { step: FraudReportFlowStep; values: Partial<FraudReportFormValues> }[] = [
    {
      step: "Incident",
      values: { ...incident, reportedReason: "Manipulated", discoveredAt: undefined },
    },
    {
      step: "Fraudster",
      values: {
        fraudsterChannels: ["Phone"],
        sharedInformationWithFraudster: ["VerificationCode"],
        sharedInformationAnswer: "Yes",
      },
    },
    {
      step: "Card",
      values: {
        isLostOrStolen: false,
        lostOrStolenNoticedAt: undefined,
        hasContactedMerchant: undefined,
        hasContactedBankOrBeneficiary: undefined,
        hasFiledPoliceComplaint: true,
      },
    },
  ];

  // A complete draft reaches the review step: documents are optional
  const reopenComplete = (
    transactions: FraudReportTransaction[],
    steps: typeof unchanged,
    config: Partial<FakeFraudReportApiConfig> = {},
  ) => {
    const earlier = setup(config);
    startReport(earlier, { victim: "member-1", transactions });
    for (const { values } of steps) {
      earlier.next(values);
    }
    expect(earlier.result.current.step).toBe("Documents");

    const flow = setup(
      {},
      {
        fake: earlier.fake,
        openCase: savedLink(earlier.result.current.disputeCaseId.toUndefined()),
      },
    );
    expect(flow.result.current.step).toBe("Documents");
    return flow;
  };

  test.each(unchanged)(
    "keeps the review step reached after an unchanged Continue on $step",
    ({ step, values }) => {
      const flow = reopenComplete([card], unchanged);

      flow.goTo(step);
      flow.next(values);

      expect(flow.goTo("Review")).toBe(true);
    },
  );

  test("reaches the review step when a complete draft is resumed too", () => {
    const earlier = setup();
    startReport(earlier, { victim: "member-1", transactions: [card] });
    for (const { values } of unchanged) {
      earlier.next(values);
    }
    const flow = setup({}, { fake: earlier.fake, resumeFrom: fromCard });

    flow.resume();

    expect(flow.result.current.step).toBe("Documents");
    expect(flow.goTo("Review")).toBe(true);
  });

  test("keeps the review step reached after an unchanged Continue on Transfer", () => {
    const transferValues: Partial<FraudReportFormValues> = {
      hasContactedBankOrBeneficiary: undefined,
      hasFiledPoliceComplaint: true,
    };
    const flow = reopenComplete(
      [transfer],
      [
        { step: "Incident", values: incident },
        { step: "Transfer", values: transferValues },
      ],
    );

    flow.goTo("Transfer");
    flow.next(transferValues);

    expect(flow.goTo("Review")).toBe(true);
  });
});
