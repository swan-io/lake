import { Option } from "@bloodyowl/boxed";
import { describe, expect, test } from "vitest";
import de from "../../locales/de.json";
import en from "../../locales/en.json";
import es from "../../locales/es.json";
import fi from "../../locales/fi.json";
import fr from "../../locales/fr.json";
import it from "../../locales/it.json";
import nl from "../../locales/nl.json";
import pt from "../../locales/pt.json";
import type { FraudReportApiError } from "../fraudReport/api";
import { createFakeTransaction } from "../fraudReport/fakeApi";
import {
  getFlowErrorMessage,
  getSentBackDetails,
  getTransactionsLimitMessage,
} from "../fraudReport/messages";
import { DRAFT_LIFETIME_DAYS } from "../fraudReport/resume";
import { MAX_TRANSACTIONS } from "../fraudReport/transactions";
import type { FraudReportRejection } from "../fraudReport/types";

test("gives the limit of a report", () => {
  expect(getTransactionsLimitMessage()).toBe(
    `You can report up to ${MAX_TRANSACTIONS} transactions at a time.`,
  );
});

test("gives the limit the API rejection carries", () => {
  expect(getTransactionsLimitMessage({ max: 50 })).toBe(
    "You can report up to 50 transactions at a time.",
  );
});

test("says how many transactions to remove", () => {
  expect(getTransactionsLimitMessage({ toRemove: 2 })).toBe(
    `You can report up to ${MAX_TRANSACTIONS} transactions at a time. Remove 2 to continue.`,
  );
});

test("says how many to remove with the limit the API rejection carries", () => {
  expect(getTransactionsLimitMessage({ max: 50, toRemove: 2 })).toBe(
    "You can report up to 50 transactions at a time. Remove 2 to continue.",
  );
});

test("asks to remove nothing when nothing is over the limit", () => {
  expect(getTransactionsLimitMessage({ toRemove: 0 })).toBe(getTransactionsLimitMessage());
});

test.each([
  "fraudReport.transactions.limit",
  "fraudReport.picker.limitExceeded",
  "fraudReport.picker.description",
  "fraudReport.intro.rule.transactions",
] as const)("%s takes the limit as an argument", key => {
  expect(en[key]).toContain("{max}");
  expect(en[key]).not.toContain(String(MAX_TRANSACTIONS));
});

test.each(Object.entries({ de, en, es, fi, fr, it, nl, pt }))(
  "the %s saved rule takes the draft lifetime as an argument",
  (_, locale) => {
    expect(locale["fraudReport.intro.rule.saved"]).toContain("{days}");
    expect(locale["fraudReport.intro.rule.saved"]).not.toContain(String(DRAFT_LIFETIME_DAYS));
  },
);

describe("getFlowErrorMessage", () => {
  test.each([undefined, "Save", "Submit", "Cancel"] as const)(
    "gives the rejection's message when the call is %s",
    call => {
      expect(
        getFlowErrorMessage(
          {
            kind: "rejection",
            rejection: {
              __typename: "DisputeCaseNotFoundRejection",
              message: "",
              disputeCaseId: "case-1",
            },
          },
          call,
        ),
      ).toBe(en["rejection.DisputeCaseNotFoundRejection"]);
    },
  );

  test.each([undefined, "Save", "Submit", "Cancel"] as const)(
    "gives the limit the transactions limit rejection carries when the call is %s",
    call => {
      expect(
        getFlowErrorMessage(
          {
            kind: "rejection",
            rejection: {
              __typename: "DisputeCaseTransactionsLimitExceededRejection",
              message: "",
              transactionCount: 60,
              maxTransactionCount: 50,
            },
          },
          call,
        ),
      ).toBe(getTransactionsLimitMessage({ max: 50 }));
    },
  );

  test.each([
    { name: "a network error", error: new Error("Network error") },
    { name: "a FORBIDDEN error", error: new Error("FORBIDDEN") },
    { name: "an unknown value", error: undefined },
  ])("gives the generic error for $name", ({ error }) => {
    expect(getFlowErrorMessage({ kind: "error", error })).toBe(en["error.generic"]);
  });

  test("gives the save error when the draft or an update fails", () => {
    expect(getFlowErrorMessage({ kind: "error", error: new Error("Network error") }, "Save")).toBe(
      en["fraudReport.saveError"],
    );
  });

  test.each(["Submit", "Cancel"] as const)("gives the generic error when a %s fails", call => {
    expect(getFlowErrorMessage({ kind: "error", error: new Error("Network error") }, call)).toBe(
      en["error.generic"],
    );
  });
});

describe("getSentBackDetails", () => {
  const first = createFakeTransaction("transaction-1", "SepaCreditTransferOut");
  const second = createFakeTransaction("transaction-2", "CardOutDebit");
  const third = createFakeTransaction("transaction-3", "SepaCreditTransferOut");
  const selected = [first, second, third];

  const alreadyReported = (ids: string[]): FraudReportApiError<FraudReportRejection> => ({
    kind: "rejection",
    rejection: {
      __typename: "DisputeCaseTransactionsAlreadyReportedRejection",
      message: "",
      transactions: ids.map(transactionId => ({ transactionId, disputeCaseId: null })),
    },
  });

  test("gives the selected transactions the rejection names, in the selection's order", () => {
    expect(
      getSentBackDetails(alreadyReported([third.id, first.id]), selected).map(
        ({ transactions }) => transactions,
      ),
    ).toEqual(Option.Some([first, third]));
  });

  test("says how many selected transactions were already reported", () => {
    expect(
      getSentBackDetails(alreadyReported([third.id, first.id]), selected).map(
        ({ description }) => description,
      ),
    ).toEqual(
      Option.Some(
        "2 of the transactions you selected were already reported. Remove them to continue.",
      ),
    );
  });

  test("leaves out a transaction that isn't selected", () => {
    expect(getSentBackDetails(alreadyReported([second.id, "transaction-9"]), selected)).toEqual(
      Option.Some({
        description:
          "1 of the transactions you selected were already reported. Remove them to continue.",
        transactions: [second],
      }),
    );
  });

  test("gives the reporting window with the transactions that are too old", () => {
    expect(
      getSentBackDetails(
        {
          kind: "rejection",
          rejection: {
            __typename: "DisputeCaseTransactionsOutsideReportingWindowRejection",
            message: "",
            transactions: [
              { transactionId: second.id, reportingWindowEndedAt: "2026-01-01T00:00:00.000Z" },
            ],
          },
        },
        selected,
      ),
    ).toEqual(
      Option.Some({
        description:
          "You can only report transactions from the last 13 months. Remove them to continue.",
        transactions: [second],
      }),
    );
  });

  test("asks to remove the transactions that can't be reported", () => {
    expect(
      getSentBackDetails(
        {
          kind: "rejection",
          rejection: {
            __typename: "DisputeCaseTransactionsNotReportableRejection",
            message: "",
            transactions: [
              { transactionId: third.id, reason: "TransactionStatusNotReportable" },
              { transactionId: first.id, reason: "TransactionTypeNotReportable" },
            ],
          },
        },
        selected,
      ),
    ).toEqual(
      Option.Some({
        description: "Remove them from your report to continue.",
        transactions: [first, third],
      }),
    );
  });

  test.each<{ name: string; error: FraudReportApiError<FraudReportRejection> }>([
    {
      name: "a rejection that names no transaction",
      error: {
        kind: "rejection",
        rejection: {
          __typename: "DisputeCaseTransactionsLimitExceededRejection",
          message: "",
          transactionCount: 60,
          maxTransactionCount: 50,
        },
      },
    },
    {
      name: "transactions that weren't found",
      error: {
        kind: "rejection",
        rejection: {
          __typename: "DisputeCaseTransactionsNotFoundRejection",
          message: "",
          transactionIds: [first.id],
        },
      },
    },
    { name: "a network error", error: { kind: "error", error: new Error("Network error") } },
    {
      name: "a rejection that names no selected transaction",
      error: {
        kind: "rejection",
        rejection: {
          __typename: "DisputeCaseTransactionsNotReportableRejection",
          message: "",
          transactions: [
            { transactionId: "transaction-9", reason: "TransactionTypeNotReportable" },
          ],
        },
      },
    },
  ])("gives nothing for $name", ({ error }) => {
    expect(getSentBackDetails(error, selected)).toEqual(Option.None());
  });
});
