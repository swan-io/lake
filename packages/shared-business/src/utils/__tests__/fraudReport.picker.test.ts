import { describe, expect, test } from "vitest";
import { createFakeTransaction } from "../fraudReport/fakeApi";
import {
  FraudReportPickerRow,
  getPickerTransactions,
  getSelectAllValue,
  toggleAllTransactions,
  toggleTransaction,
} from "../fraudReport/picker";

const victimCard = createFakeTransaction("card-victim", "CardOutDebit");
const otherCard = createFakeTransaction("card-other", "CardOutDebit");
const sepa = createFakeTransaction("transfer-sepa", "SepaCreditTransferOut");
const instant = createFakeTransaction("transfer-instant", "SepaInstantCreditTransferOut");
const international = createFakeTransaction(
  "transfer-international",
  "InternationalCreditTransferOut",
);
const internal = createFakeTransaction("transfer-internal", "InternalCreditTransferOut");

const rows: FraudReportPickerRow[] = [
  { transaction: victimCard, cardAccountMembershipId: "member-victim" },
  { transaction: otherCard, cardAccountMembershipId: "member-other" },
  { transaction: sepa, cardAccountMembershipId: null },
  { transaction: instant, cardAccountMembershipId: null },
  { transaction: international, cardAccountMembershipId: null },
  { transaction: internal, cardAccountMembershipId: null },
];

describe("getPickerTransactions", () => {
  test("lists a card transaction only when its card belongs to the victim", () => {
    const listed = getPickerTransactions(rows, "member-victim");

    expect(listed).toContain(victimCard);
    expect(listed).not.toContain(otherCard);
  });

  test("lists every transfer, whoever the victim is", () => {
    expect(getPickerTransactions(rows, "member-other")).toEqual([
      otherCard,
      sepa,
      instant,
      international,
      internal,
    ]);
  });

  test("lists no card transaction while the victim isn't known", () => {
    expect(getPickerTransactions(rows, undefined)).toEqual([
      sepa,
      instant,
      international,
      internal,
    ]);
  });

  test("leaves out a card transaction whose card has no known account membership", () => {
    expect(
      getPickerTransactions(
        [{ transaction: victimCard, cardAccountMembershipId: null }],
        "member-victim",
      ),
    ).toEqual([]);
  });

  test("keeps the order of the rows and removes duplicates", () => {
    expect(
      getPickerTransactions(
        [
          { transaction: sepa, cardAccountMembershipId: null },
          { transaction: victimCard, cardAccountMembershipId: "member-victim" },
          { transaction: sepa, cardAccountMembershipId: null },
        ],
        "member-victim",
      ),
    ).toEqual([sepa, victimCard]);
  });
});

describe("toggleTransaction", () => {
  test("adds a transaction that isn't selected, after the others", () => {
    expect(toggleTransaction([sepa], victimCard)).toEqual([sepa, victimCard]);
  });

  test("removes a selected transaction, matched by ID", () => {
    expect(toggleTransaction([sepa, victimCard], { ...sepa, counterparty: "Renamed" })).toEqual([
      victimCard,
    ]);
  });
});

describe("getSelectAllValue", () => {
  test("is false when no listed transaction is selected", () => {
    expect(getSelectAllValue([otherCard], [sepa, instant])).toBe(false);
  });

  test("is mixed when some listed transactions are selected", () => {
    expect(getSelectAllValue([sepa], [sepa, instant])).toBe("mixed");
  });

  test("is true when every listed transaction is selected", () => {
    expect(getSelectAllValue([instant, sepa, otherCard], [sepa, instant])).toBe(true);
  });

  test("is false when nothing is listed", () => {
    expect(getSelectAllValue([sepa], [])).toBe(false);
  });
});

describe("toggleAllTransactions", () => {
  test("selects the listed transactions that aren't selected yet", () => {
    expect(toggleAllTransactions([instant], [sepa, instant, internal])).toEqual([
      instant,
      sepa,
      internal,
    ]);
  });

  test("unselects the listed transactions when all of them are selected", () => {
    expect(toggleAllTransactions([sepa, instant], [sepa, instant])).toEqual([]);
  });

  test("keeps a selected transaction that isn't listed, both ways", () => {
    expect(toggleAllTransactions([otherCard], [sepa])).toEqual([otherCard, sepa]);
    expect(toggleAllTransactions([otherCard, sepa], [sepa])).toEqual([otherCard]);
  });
});
