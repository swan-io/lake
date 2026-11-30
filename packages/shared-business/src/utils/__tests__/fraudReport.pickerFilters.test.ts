import dayjs from "dayjs";
import { describe, expect, test } from "vitest";
import {
  hasPickerFilters,
  isSamePickerFilters,
  parseAmountFilter,
  pickerFilterTypes,
  setPickerFilters,
  toExecutionDateBounds,
  togglePickerFilterType,
  validateFromDate,
  validateToDate,
} from "../fraudReport/pickerFilters";

describe("setPickerFilters", () => {
  test("adds a filter and keeps the others", () => {
    expect(setPickerFilters({ amount: "12.50" }, { fromDate: "2026-11-01" })).toEqual({
      amount: "12.50",
      fromDate: "2026-11-01",
    });
  });

  test("replaces a filter that is already set", () => {
    expect(
      setPickerFilters({ types: ["CardOutDebit"] }, { types: ["SepaCreditTransferOut"] }),
    ).toEqual({ types: ["SepaCreditTransferOut"] });
  });

  test("removes a filter set to undefined, an empty text or an empty list", () => {
    const filters = {
      search: "rewe",
      amount: "12.50",
      types: ["CardOutDebit" as const],
      toDate: "2026-11-02",
    };

    expect(
      setPickerFilters(filters, { search: "", amount: undefined, types: [], toDate: "2026-11-02" }),
    ).toEqual({ toDate: "2026-11-02" });
  });

  test("trims the search, and removes it when only spaces are left", () => {
    expect(setPickerFilters({}, { search: "  rewe " })).toEqual({ search: "rewe" });
    expect(setPickerFilters({ search: "rewe" }, { search: "   " })).toEqual({});
  });
});

describe("hasPickerFilters", () => {
  test("is false without any filter", () => {
    expect(hasPickerFilters({})).toBe(false);
  });

  test("is true with a search or a chip filter", () => {
    expect(hasPickerFilters({ search: "rewe" })).toBe(true);
    expect(hasPickerFilters({ amount: "12" })).toBe(true);
  });
});

describe("parseAmountFilter", () => {
  test("accepts an amount with up to two decimals", () => {
    expect(parseAmountFilter("12")).toEqual({ amount: "12" });
    expect(parseAmountFilter(" 3010.99 ")).toEqual({ amount: "3010.99" });
    expect(parseAmountFilter("0.5")).toEqual({ amount: "0.5" });
  });

  test("reads a comma as the decimal separator", () => {
    expect(parseAmountFilter("657,75")).toEqual({ amount: "657.75" });
  });

  test("an empty text clears the filter", () => {
    expect(parseAmountFilter("  ")).toEqual({ amount: undefined });
  });

  test("rejects anything else", () => {
    expect(parseAmountFilter("abc")).toEqual({ error: "InvalidAmount" });
    expect(parseAmountFilter("12.345")).toEqual({ error: "InvalidAmount" });
    expect(parseAmountFilter("-12")).toEqual({ error: "InvalidAmount" });
    expect(parseAmountFilter("1 000")).toEqual({ error: "InvalidAmount" });
    expect(parseAmountFilter("12.")).toEqual({ error: "InvalidAmount" });
  });
});

describe("validateFromDate", () => {
  test("accepts any date without an end", () => {
    expect(validateFromDate("2026-11-30", undefined)).toBeUndefined();
  });

  test("rejects a date after the end of the range, accepts the same day", () => {
    expect(validateFromDate("2026-11-11", "2026-11-10")).toBe("StartAfterEnd");
    expect(validateFromDate("2026-11-10", "2026-11-10")).toBeUndefined();
    expect(validateFromDate("2026-11-09", "2026-11-10")).toBeUndefined();
  });

  test("rejects a date that doesn't exist", () => {
    expect(validateFromDate("2026-02-30", undefined)).toBe("InvalidDate");
    expect(validateFromDate("", undefined)).toBe("InvalidDate");
  });
});

describe("validateToDate", () => {
  test("accepts any date without a start", () => {
    expect(validateToDate("2026-11-30", undefined)).toBeUndefined();
  });

  test("rejects a date before the start of the range, accepts the same day", () => {
    expect(validateToDate("2026-11-09", "2026-11-10")).toBe("StartAfterEnd");
    expect(validateToDate("2026-11-10", "2026-11-10")).toBeUndefined();
    expect(validateToDate("2026-11-11", "2026-11-10")).toBeUndefined();
  });

  test("rejects a date that doesn't exist", () => {
    expect(validateToDate("2026-13-01", undefined)).toBe("InvalidDate");
  });
});

describe("toExecutionDateBounds", () => {
  test("has no bound without a date filter", () => {
    expect(toExecutionDateBounds({ search: "rewe" })).toEqual({});
  });

  test("starts at the beginning of the first day, in the user's time zone", () => {
    expect(toExecutionDateBounds({ fromDate: "2026-11-04" })).toEqual({
      isAfterExecutionDate: dayjs("2026-11-04T00:00:00").toISOString(),
    });
  });

  test("ends at the beginning of the day after the last one, so the last day is included", () => {
    expect(toExecutionDateBounds({ toDate: "2026-11-04" })).toEqual({
      isBeforeExecutionDate: dayjs("2026-11-05T00:00:00").toISOString(),
    });
  });

  test("includes a transaction of the only day of a one-day range", () => {
    const { isAfterExecutionDate = "", isBeforeExecutionDate = "" } = toExecutionDateBounds({
      fromDate: "2026-11-04",
      toDate: "2026-11-04",
    });
    const executionDate = dayjs("2026-11-04T15:30:00").toISOString();

    expect(isAfterExecutionDate <= executionDate).toBe(true);
    expect(executionDate < isBeforeExecutionDate).toBe(true);
  });
});

describe("togglePickerFilterType", () => {
  test("adds a type that isn't ticked", () => {
    expect(togglePickerFilterType(undefined, "CardOutDebit")).toEqual(["CardOutDebit"]);
  });

  test("removes a ticked type", () => {
    expect(
      togglePickerFilterType(["CardOutDebit", "SepaCreditTransferOut"], "CardOutDebit"),
    ).toEqual(["SepaCreditTransferOut"]);
    expect(togglePickerFilterType(["CardOutDebit"], "CardOutDebit")).toEqual([]);
  });

  test("keeps the order of the list, whatever the order of the ticks", () => {
    expect(togglePickerFilterType(["InternalCreditTransferOut"], "CardOutDebit")).toEqual([
      "CardOutDebit",
      "InternalCreditTransferOut",
    ]);
  });

  test("lists the card first, then the transfers", () => {
    expect(pickerFilterTypes).toEqual([
      "CardOutDebit",
      "SepaCreditTransferOut",
      "SepaInstantCreditTransferOut",
      "InternationalCreditTransferOut",
      "InternalCreditTransferOut",
    ]);
  });
});

describe("isSamePickerFilters", () => {
  test("is true for the same values", () => {
    expect(
      isSamePickerFilters(
        { search: "rewe", types: ["CardOutDebit"] },
        { search: "rewe", types: ["CardOutDebit"] },
      ),
    ).toBe(true);
    expect(isSamePickerFilters({}, {})).toBe(true);
  });

  test("is false when a value differs, is added or is removed", () => {
    expect(isSamePickerFilters({ search: "rewe" }, { search: "lidl" })).toBe(false);
    expect(isSamePickerFilters({}, { amount: "12" })).toBe(false);
    expect(isSamePickerFilters({ fromDate: "2026-11-01" }, {})).toBe(false);
    expect(isSamePickerFilters({ toDate: "2026-11-01" }, { toDate: "2026-11-02" })).toBe(false);
    expect(
      isSamePickerFilters(
        { types: ["CardOutDebit"] },
        { types: ["CardOutDebit", "SepaCreditTransferOut"] },
      ),
    ).toBe(false);
  });
});
