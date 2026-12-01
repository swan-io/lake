import { describe, expect, test } from "vitest";
import { createFakeTransaction } from "../fraudReport/fakeApi";
import {
  getTransactionsOverLimit,
  getTransactionsTotal,
  MAX_TRANSACTIONS,
  removeDuplicateTransactions,
} from "../fraudReport/transactions";

const withAmount = (value: string, currency = "EUR") =>
  createFakeTransaction(`card-${value}`, "CardOutDebit", { amount: { value, currency } });

describe("getTransactionsTotal", () => {
  test("adds the amounts without rounding drift", () => {
    expect(getTransactionsTotal([withAmount("1.15"), withAmount("2.30")])).toEqual({
      value: 3.45,
      currency: "EUR",
    });
  });

  test("uses the first transaction's currency, while mixed currencies are pending Product", () => {
    expect(getTransactionsTotal([withAmount("5.00", "GBP"), withAmount("1.00")])).toEqual({
      value: 6,
      currency: "GBP",
    });
  });

  test("is zero euros when nothing is selected", () => {
    expect(getTransactionsTotal([])).toEqual({ value: 0, currency: "EUR" });
  });
});

describe("removeDuplicateTransactions", () => {
  test("keeps the first of rows with the same ID, in order", () => {
    const card = createFakeTransaction("card-1", "CardOutDebit");
    const transfer = createFakeTransaction("transfer-1", "SepaCreditTransferOut");

    expect(
      removeDuplicateTransactions([card, transfer, { ...card, counterparty: "Lidl" }]),
    ).toEqual([card, transfer]);
  });
});

describe("getTransactionsOverLimit", () => {
  test("is 0 up to the limit", () => {
    expect(getTransactionsOverLimit(0)).toBe(0);
    expect(getTransactionsOverLimit(MAX_TRANSACTIONS)).toBe(0);
  });

  test("is the number of transactions to remove over the limit", () => {
    expect(getTransactionsOverLimit(MAX_TRANSACTIONS + 1)).toBe(1);
    expect(getTransactionsOverLimit(MAX_TRANSACTIONS + 2)).toBe(2);
  });
});
