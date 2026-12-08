import { describe, expect, test } from "vitest";
import de from "../../locales/de.json";
import en from "../../locales/en.json";
import es from "../../locales/es.json";
import fi from "../../locales/fi.json";
import fr from "../../locales/fr.json";
import it from "../../locales/it.json";
import nl from "../../locales/nl.json";
import pt from "../../locales/pt.json";
import { getFlowErrorMessage, getTransactionsLimitMessage } from "../fraudReport/messages";
import { DRAFT_LIFETIME_DAYS } from "../fraudReport/resume";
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

test("fraudReport.intro.rule.deadline takes the draft lifetime as an argument", () => {
  expect(en["fraudReport.intro.rule.deadline"]).toContain("{days}");
  expect(en["fraudReport.intro.rule.deadline"]).not.toContain(String(DRAFT_LIFETIME_DAYS));
});

test.each(Object.entries({ de, en, es, fi, fr, it, nl, pt }))(
  "the %s intro never writes the draft lifetime",
  (_, locale) => {
    expect(
      Object.entries(locale).filter(
        ([key, value]) =>
          key.startsWith("fraudReport.intro.") && value.includes(String(DRAFT_LIFETIME_DAYS)),
      ),
    ).toEqual([]);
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
