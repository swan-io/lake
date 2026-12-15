import { describe, expect, test } from "vitest";
import {
  type FraudReportRejectionContext,
  type FraudReportRejectionStep,
  getRejectionStep,
} from "../fraudReport/rejections";
import {
  type DisputeCaseIncompleteRejection,
  type DisputeCaseTransactionsAlreadyReportedRejection,
  type DisputeCaseTransactionsOutsideReportingWindowRejection,
  type FraudReportRejection,
  fraudReportDetailsSteps,
} from "../fraudReport/types";

type Typename = FraudReportRejection["__typename"];

// A Record, so a rejection added to the contract fails typecheck until it is listed here
const rejections: { [K in Typename]: Extract<FraudReportRejection, { __typename: K }> } = {
  AccountMembershipNotFoundRejection: {
    __typename: "AccountMembershipNotFoundRejection",
    message: "",
    id: "membership-2",
  },
  DisputeCaseDetailsNotApplicableRejection: {
    __typename: "DisputeCaseDetailsNotApplicableRejection",
    message: "",
    fields: [{ path: ["fraudCardDetails"] }],
  },
  DisputeCaseIncompleteRejection: {
    __typename: "DisputeCaseIncompleteRejection",
    message: "",
    missingFields: [{ path: ["fraudDetails"] }],
  },
  DisputeCaseMultipleAccountsRejection: {
    __typename: "DisputeCaseMultipleAccountsRejection",
    message: "",
    accountIds: ["account-1", "account-2"],
  },
  DisputeCaseMultipleCardHoldersRejection: {
    __typename: "DisputeCaseMultipleCardHoldersRejection",
    message: "",
    accountMembershipIds: ["membership-1", "membership-2"],
  },
  DisputeCaseNotFoundRejection: {
    __typename: "DisputeCaseNotFoundRejection",
    message: "",
    disputeCaseId: "case-1",
  },
  DisputeCaseTransactionsAlreadyReportedRejection: {
    __typename: "DisputeCaseTransactionsAlreadyReportedRejection",
    message: "",
    transactions: [{ transactionId: "card-1", disputeCaseId: null }],
  },
  DisputeCaseTransactionsLimitExceededRejection: {
    __typename: "DisputeCaseTransactionsLimitExceededRejection",
    message: "",
    transactionCount: 101,
    maxTransactionCount: 100,
  },
  DisputeCaseTransactionsNotFoundRejection: {
    __typename: "DisputeCaseTransactionsNotFoundRejection",
    message: "",
    transactionIds: ["card-1"],
  },
  DisputeCaseTransactionsNotReportableRejection: {
    __typename: "DisputeCaseTransactionsNotReportableRejection",
    message: "",
    transactions: [{ transactionId: "card-1", reason: "TransactionStatusNotReportable" }],
  },
  DisputeCaseTransactionsOutsideReportingWindowRejection: {
    __typename: "DisputeCaseTransactionsOutsideReportingWindowRejection",
    message: "",
    transactions: [{ transactionId: "card-1", reportingWindowEndedAt: "2026-01-01T00:00:00.000Z" }],
  },
  DisputeCaseWrongStatusRejection: {
    __typename: "DisputeCaseWrongStatusRejection",
    message: "",
    disputeCaseId: "case-1",
    currentStatus: "Canceled",
    expectedStatuses: ["Draft"],
  },
};

const expectedSteps: Record<Typename, FraudReportRejectionStep> = {
  AccountMembershipNotFoundRejection: "Victim",
  DisputeCaseDetailsNotApplicableRejection: "Transactions",
  DisputeCaseIncompleteRejection: "Incident",
  DisputeCaseMultipleAccountsRejection: "Transactions",
  DisputeCaseMultipleCardHoldersRejection: "Transactions",
  DisputeCaseNotFoundRejection: "Rejected",
  DisputeCaseTransactionsAlreadyReportedRejection: "Rejected",
  DisputeCaseTransactionsLimitExceededRejection: "Transactions",
  DisputeCaseTransactionsNotFoundRejection: "Transactions",
  DisputeCaseTransactionsNotReportableRejection: "Transactions",
  DisputeCaseTransactionsOutsideReportingWindowRejection: "Rejected",
  DisputeCaseWrongStatusRejection: "Rejected",
};

const incomplete = (...paths: string[][]): DisputeCaseIncompleteRejection => ({
  __typename: "DisputeCaseIncompleteRejection",
  message: "",
  missingFields: paths.map(path => ({ path })),
});

const alreadyReported = (
  ...transactionIds: string[]
): DisputeCaseTransactionsAlreadyReportedRejection => ({
  __typename: "DisputeCaseTransactionsAlreadyReportedRejection",
  message: "",
  transactions: transactionIds.map(transactionId => ({ transactionId, disputeCaseId: null })),
});

const outsideReportingWindow = (
  ...transactionIds: string[]
): DisputeCaseTransactionsOutsideReportingWindowRejection => ({
  __typename: "DisputeCaseTransactionsOutsideReportingWindowRejection",
  message: "",
  transactions: transactionIds.map(transactionId => ({
    transactionId,
    reportingWindowEndedAt: "2026-01-01T00:00:00.000Z",
  })),
});

const context: FraudReportRejectionContext = {
  detailsSteps: fraudReportDetailsSteps,
  selectedTransactionIds: ["card-1"],
  canReportForOthers: true,
};

describe("getRejectionStep", () => {
  test.each(Object.values(rejections))("maps $__typename", rejection => {
    expect(getRejectionStep(rejection, context)).toBe(expectedSteps[rejection.__typename]);
  });

  test("shows the submitted screen when the case was submitted elsewhere", () => {
    expect(
      getRejectionStep(
        { ...rejections.DisputeCaseWrongStatusRejection, currentStatus: "Submitted" },
        context,
      ),
    ).toBe("Submitted");
  });
});

describe("getRejectionStep: victim not found", () => {
  const rejection = rejections.AccountMembershipNotFoundRejection;

  test("goes back to the victim step when the user can report for others", () => {
    expect(getRejectionStep(rejection, { ...context, canReportForOthers: true })).toBe("Victim");
  });

  test("rejects the report when the user can only report for themselves", () => {
    expect(getRejectionStep(rejection, { ...context, canReportForOthers: false })).toBe("Rejected");
  });
});

describe.each([
  { name: "already reported", atFault: alreadyReported },
  { name: "outside the reporting window", atFault: outsideReportingWindow },
])("getRejectionStep: transactions $name", ({ atFault }) => {
  const twoSelected = { ...context, selectedTransactionIds: ["card-1", "transfer-1"] };

  test("goes back to the transactions when another selected transaction can be reported", () => {
    expect(getRejectionStep(atFault("card-1"), twoSelected)).toBe("Transactions");
  });

  test("rejects the report when every selected transaction is at fault", () => {
    expect(getRejectionStep(atFault("card-1", "transfer-1", "card-2"), twoSelected)).toBe(
      "Rejected",
    );
  });

  test("rejects the report when no transaction at fault is in the selection", () => {
    expect(getRejectionStep(atFault("card-2"), twoSelected)).toBe("Rejected");
  });
});

describe("getRejectionStep: incomplete", () => {
  test.each<[string[], FraudReportRejectionStep]>([
    [["victimAccountMembershipId"], "Victim"],
    [["transactionIds"], "Transactions"],
    [["fraudDetails"], "Incident"],
    [["fraudDetails", "reportedReason"], "Incident"],
    [["fraudDetails", "reportedTypology"], "Incident"],
    [["fraudDetails", "description"], "Incident"],
    [["fraudDetails", "discoveredAt"], "Incident"],
    [["fraudDetails", "discoveryDetails"], "Incident"],
    [["fraudDetails", "fraudsterChannels"], "Fraudster"],
    [["fraudDetails", "sharedInformationWithFraudster"], "Fraudster"],
    [["fraudCardDetails"], "Card"],
    [["fraudCardDetails", "isLostOrStolen"], "Card"],
    [["fraudCardDetails", "lostOrStolenNoticedAt"], "Card"],
  ])("sends a missing %j to %s", (path, step) => {
    expect(getRejectionStep(incomplete(path), context)).toBe(step);
  });

  test("sends several missing fields to the earliest step", () => {
    expect(
      getRejectionStep(
        incomplete(["fraudCardDetails"], ["transactionIds"], ["fraudDetails", "fraudsterChannels"]),
        context,
      ),
    ).toBe("Transactions");
  });

  test("sends missing fraudster and card fields to the fraudster sub-step, which comes first", () => {
    expect(
      getRejectionStep(incomplete(["fraudCardDetails"], ["fraudDetails", "fraudsterChannels"]), {
        ...context,
        detailsSteps: ["Fraudster", "Card"],
      }),
    ).toBe("Fraudster");
  });

  test("picks the earliest step after moving fields out of missing sub-steps", () => {
    expect(
      getRejectionStep(incomplete(["fraudCardDetails"], ["fraudDetails", "fraudsterChannels"]), {
        ...context,
        detailsSteps: ["Card"],
      }),
    ).toBe("Incident");
  });

  test("ignores fields the form can't fix when another one can be fixed", () => {
    expect(
      getRejectionStep(
        incomplete(["fraudCardDetails"], ["fraudDetails", "hasFiledPoliceComplaint"]),
        context,
      ),
    ).toBe("Card");
  });

  test("sends fraudster fields to the incident when the flow has no fraudster sub-step", () => {
    expect(
      getRejectionStep(incomplete(["fraudDetails", "fraudsterChannels"]), {
        ...context,
        detailsSteps: ["Card"],
      }),
    ).toBe("Incident");
  });

  test("sends card fields to the transactions when the flow has no card sub-step", () => {
    expect(
      getRejectionStep(incomplete(["fraudCardDetails"]), {
        ...context,
        detailsSteps: ["Transfer"],
      }),
    ).toBe("Transactions");
  });

  test.each([
    [["fraudDetails", "hasFiledPoliceComplaint"]],
    [["fraudCardDetails", "hasContactedMerchant"]],
    [["fraudTransferDetails"]],
    [["fraudTransferDetails", "hasContactedBankOrBeneficiary"]],
    [["externalReference"]],
    [["unknownField"]],
  ])("rejects the report when only %j is missing", path => {
    expect(getRejectionStep(incomplete(path), context)).toBe("Rejected");
  });

  test("rejects the report when no missing field is given", () => {
    expect(getRejectionStep(incomplete(), context)).toBe("Rejected");
  });
});
