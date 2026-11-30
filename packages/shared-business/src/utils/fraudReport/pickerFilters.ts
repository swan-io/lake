import dayjs from "dayjs";
import type { FraudReportTransactionType } from "./types";

export const PICKER_DATE_FORMAT = "YYYY-MM-DD";

// What the picker's filter bar holds. A filter that isn't set has no key.
export type FraudReportPickerFilters = {
  // Trimmed. The API looks for it in the ID, the counterparty, the label and the reference.
  search?: string;
  // Execution dates, `YYYY-MM-DD`, both included.
  fromDate?: string;
  toDate?: string;
  // An exact amount, with a dot as the decimal separator.
  amount?: string;
  types?: FraudReportTransactionType[];
};

// Every type, in the order the filter lists them. A new type doesn't compile until it is added.
const typeOrder: Record<FraudReportTransactionType, true> = {
  CardOutDebit: true,
  SepaCreditTransferOut: true,
  SepaInstantCreditTransferOut: true,
  InternationalCreditTransferOut: true,
  InternalCreditTransferOut: true,
};

export const pickerFilterTypes = Object.keys(typeOrder) as FraudReportTransactionType[];

// The result follows the list's order, whatever the order the types were ticked in.
export const togglePickerFilterType = (
  types: FraudReportTransactionType[] = [],
  type: FraudReportTransactionType,
) =>
  pickerFilterTypes.filter(item => (item === type ? !types.includes(type) : types.includes(item)));

const isEmpty = (value: string | string[] | undefined) => value == null || value.length === 0;

// The filters that change. One that is cleared comes as `undefined`.
export type FraudReportPickerFiltersPatch = {
  [K in keyof FraudReportPickerFilters]: FraudReportPickerFilters[K] | undefined;
};

export const setPickerFilters = (
  filters: FraudReportPickerFilters,
  patch: FraudReportPickerFiltersPatch,
): FraudReportPickerFilters => {
  const { search, fromDate, toDate, amount, types } = { ...filters, ...patch };
  const trimmed = search?.trim();

  return {
    ...(isEmpty(trimmed) ? {} : { search: trimmed }),
    ...(isEmpty(fromDate) ? {} : { fromDate }),
    ...(isEmpty(toDate) ? {} : { toDate }),
    ...(isEmpty(amount) ? {} : { amount }),
    ...(isEmpty(types) ? {} : { types }),
  };
};

export const isSamePickerFilters = (a: FraudReportPickerFilters, b: FraudReportPickerFilters) =>
  a.search === b.search &&
  a.fromDate === b.fromDate &&
  a.toDate === b.toDate &&
  a.amount === b.amount &&
  (a.types ?? []).join() === (b.types ?? []).join();

export const hasPickerFilters = (filters: FraudReportPickerFilters) =>
  Object.keys(filters).length > 0;

const AMOUNT_REGEX = /^\d+(\.\d{1,2})?$/;

export const parseAmountFilter = (
  text: string,
): { amount: string | undefined } | { error: "InvalidAmount" } => {
  const amount = text.trim().replace(",", ".");

  if (amount === "") {
    return { amount: undefined };
  }

  return AMOUNT_REGEX.test(amount) ? { amount } : { error: "InvalidAmount" };
};

export type FraudReportDateFilterError = "InvalidDate" | "StartAfterEnd";

const isValidDate = (date: string) => dayjs.utc(date, PICKER_DATE_FORMAT, true).isValid();

// `YYYY-MM-DD` dates sort like the days they stand for.
export const validateFromDate = (
  date: string,
  toDate: string | undefined,
): FraudReportDateFilterError | undefined =>
  !isValidDate(date)
    ? "InvalidDate"
    : toDate != null && date > toDate
      ? "StartAfterEnd"
      : undefined;

export const validateToDate = (
  date: string,
  fromDate: string | undefined,
): FraudReportDateFilterError | undefined =>
  !isValidDate(date)
    ? "InvalidDate"
    : fromDate != null && date < fromDate
      ? "StartAfterEnd"
      : undefined;

// The dates as `TransactionsFiltersInput` takes them: after is inclusive, before is exclusive.
// A day is the user's day, like the dates the list shows.
export const toExecutionDateBounds = ({
  fromDate,
  toDate,
}: FraudReportPickerFilters): {
  isAfterExecutionDate?: string;
  isBeforeExecutionDate?: string;
} => ({
  ...(fromDate == null
    ? {}
    : { isAfterExecutionDate: dayjs(fromDate).startOf("day").toISOString() }),
  ...(toDate == null
    ? {}
    : { isBeforeExecutionDate: dayjs(toDate).add(1, "day").startOf("day").toISOString() }),
});
