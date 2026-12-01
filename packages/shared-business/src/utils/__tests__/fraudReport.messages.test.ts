import { expect, test } from "vitest";
import en from "../../locales/en.json";
import { getTransactionsLimitMessage } from "../fraudReport/messages";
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
