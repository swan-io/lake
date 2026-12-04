import { describe, expect, test } from "vitest";
import en from "../../locales/en.json";
import { getFlowErrorMessage, getTransactionsLimitMessage } from "../fraudReport/messages";
import { MAX_TRANSACTIONS } from "../fraudReport/transactions";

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

describe("getFlowErrorMessage", () => {
  test("gives the rejection's message", () => {
    expect(
      getFlowErrorMessage({
        kind: "rejection",
        rejection: {
          __typename: "DisputeCaseNotFoundRejection",
          message: "",
          disputeCaseId: "case-1",
        },
      }),
    ).toBe(en["rejection.DisputeCaseNotFoundRejection"]);
  });

  test("gives the limit the transactions limit rejection carries", () => {
    expect(
      getFlowErrorMessage({
        kind: "rejection",
        rejection: {
          __typename: "DisputeCaseTransactionsLimitExceededRejection",
          message: "",
          transactionCount: 60,
          maxTransactionCount: 50,
        },
      }),
    ).toBe(getTransactionsLimitMessage({ max: 50 }));
  });

  test.each([
    { name: "a network error", error: new Error("Network error") },
    { name: "a FORBIDDEN error", error: new Error("FORBIDDEN") },
    { name: "an unknown value", error: undefined },
  ])("gives the generic error for $name", ({ error }) => {
    expect(getFlowErrorMessage({ kind: "error", error })).toBe(en["error.generic"]);
  });
});
