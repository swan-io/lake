import type { FraudReportTransaction } from "./types";

export type FraudReportDateSort = "Asc" | "Desc";

// The most transactions a dispute case takes (`DisputeCaseTransactionsLimitExceededRejection`).
export const MAX_TRANSACTIONS = 100;

// How many transactions a selection has to lose to fit in one report.
export const getTransactionsOverLimit = (count: number) => Math.max(0, count - MAX_TRANSACTIONS);

export const removeDuplicateTransactions = (transactions: FraudReportTransaction[]) =>
  transactions.filter(
    (transaction, index) => transactions.findIndex(({ id }) => id === transaction.id) === index,
  );

export const getTransactionsTotal = (transactions: Pick<FraudReportTransaction, "amount">[]) => {
  const cents = transactions.reduce(
    (total, { amount }) => total + Math.round(Number(amount.value) * 100),
    0,
  );

  return { value: cents / 100, currency: transactions[0]?.amount.currency ?? "EUR" };
};
