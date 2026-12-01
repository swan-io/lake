import { match } from "ts-pattern";
import { removeDuplicateTransactions } from "./transactions";
import type { FraudReportTransaction } from "./types";

export type FraudReportPickerRow = {
  transaction: FraudReportTransaction;
  // The account membership of the card the transaction was made with. Null for a transfer.
  cardAccountMembershipId: string | null;
  // The transaction is in a submitted case, so it can't be reported again. A draft doesn't count.
  alreadyReported: boolean;
};

export const getPickerTransactions = (
  rows: FraudReportPickerRow[],
  victimAccountMembershipId: string | undefined,
) =>
  removeDuplicateTransactions(
    rows
      .filter(
        ({ transaction, cardAccountMembershipId, alreadyReported }) =>
          !alreadyReported &&
          match(transaction.rail)
            .with("Card", () => cardAccountMembershipId === victimAccountMembershipId)
            .with("Transfer", () => true)
            .exhaustive(),
      )
      .map(({ transaction }) => transaction),
  );

const isSelected = (selected: FraudReportTransaction[], { id }: FraudReportTransaction) =>
  selected.some(item => item.id === id);

export const toggleTransaction = (
  selected: FraudReportTransaction[],
  transaction: FraudReportTransaction,
) =>
  isSelected(selected, transaction)
    ? selected.filter(({ id }) => id !== transaction.id)
    : [...selected, transaction];

export const getSelectAllValue = (
  selected: FraudReportTransaction[],
  listed: FraudReportTransaction[],
): boolean | "mixed" => {
  const count = listed.filter(item => isSelected(selected, item)).length;

  return count === 0 ? false : count === listed.length ? true : "mixed";
};

// Only the listed transactions change: a selected one that isn't listed (not loaded yet) stays.
export const toggleAllTransactions = (
  selected: FraudReportTransaction[],
  listed: FraudReportTransaction[],
) =>
  getSelectAllValue(selected, listed) === true
    ? selected.filter(item => !isSelected(listed, item))
    : [...selected, ...listed.filter(item => !isSelected(selected, item))];

export const MAX_PAGES_WITHOUT_ROWS = 3;

export type PickerPages = {
  rowCount: number;
  listedCount: number;
  withoutRows: number;
  // The rows are about to be replaced by another list (the filters changed).
  restarted: boolean;
};

export const restartPickerPages = (pages: PickerPages): PickerPages => ({
  ...pages,
  withoutRows: 0,
  restarted: true,
});

// Counts the pages in a row that added no listed row, so the picker can stop asking for more
// on its own: the victim filter could otherwise page through the whole account.
export const countPagesWithoutRows = (
  previous: PickerPages,
  rowCount: number,
  listedCount: number,
  // A load just ended. Another list can have as many rows as the one before: only this tells
  // that it arrived. An app that never passes `loading` gets one more page before the pause.
  loaded = false,
): PickerPages => {
  if (rowCount === previous.rowCount && !(previous.restarted && loaded)) {
    return previous;
  }
  // No row loaded isn't a page.
  if (rowCount === 0) {
    return { rowCount, listedCount, withoutRows: 0, restarted: false };
  }
  // Another list: its first page is compared with nothing.
  const firstPage = previous.restarted || rowCount < previous.rowCount;
  const added = firstPage ? listedCount > 0 : listedCount > previous.listedCount;

  return {
    rowCount,
    listedCount,
    withoutRows: added ? 0 : firstPage ? 1 : previous.withoutRows + 1,
    restarted: false,
  };
};
