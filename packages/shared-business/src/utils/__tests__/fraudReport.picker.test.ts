import { describe, expect, test } from "vitest";
import { createFakeTransaction } from "../fraudReport/fakeApi";
import {
  countPagesWithoutRows,
  FraudReportPickerRow,
  getPickerListHeight,
  getPickerListMinHeight,
  getPickerListRoom,
  getPickerTransactions,
  getSelectAllValue,
  restartPickerPages,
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
  { transaction: victimCard, cardAccountMembershipId: "member-victim", alreadyReported: false },
  { transaction: otherCard, cardAccountMembershipId: "member-other", alreadyReported: false },
  { transaction: sepa, cardAccountMembershipId: null, alreadyReported: false },
  { transaction: instant, cardAccountMembershipId: null, alreadyReported: false },
  { transaction: international, cardAccountMembershipId: null, alreadyReported: false },
  { transaction: internal, cardAccountMembershipId: null, alreadyReported: false },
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
        [{ transaction: victimCard, cardAccountMembershipId: null, alreadyReported: false }],
        "member-victim",
      ),
    ).toEqual([]);
  });

  test("keeps the order of the rows and removes duplicates", () => {
    expect(
      getPickerTransactions(
        [
          { transaction: sepa, cardAccountMembershipId: null, alreadyReported: false },
          {
            transaction: victimCard,
            cardAccountMembershipId: "member-victim",
            alreadyReported: false,
          },
          { transaction: sepa, cardAccountMembershipId: null, alreadyReported: false },
        ],
        "member-victim",
      ),
    ).toEqual([sepa, victimCard]);
  });

  test("leaves out a transaction already in a submitted case", () => {
    expect(
      getPickerTransactions(
        [
          { transaction: sepa, cardAccountMembershipId: null, alreadyReported: true },
          {
            transaction: victimCard,
            cardAccountMembershipId: "member-victim",
            alreadyReported: true,
          },
          { transaction: instant, cardAccountMembershipId: null, alreadyReported: false },
        ],
        "member-victim",
      ),
    ).toEqual([instant]);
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

describe("countPagesWithoutRows", () => {
  const start = { rowCount: 20, listedCount: 4, withoutRows: 0, restarted: false };

  test("counts a page that adds no listed row", () => {
    expect(countPagesWithoutRows(start, 40, 4)).toEqual({
      rowCount: 40,
      listedCount: 4,
      withoutRows: 1,
      restarted: false,
    });
  });

  test("keeps counting over pages in a row", () => {
    const second = countPagesWithoutRows(countPagesWithoutRows(start, 40, 4), 60, 4);

    expect(second.withoutRows).toBe(2);
  });

  test("starts again from zero when a page adds a listed row", () => {
    const empty = countPagesWithoutRows(start, 40, 4);

    expect(countPagesWithoutRows(empty, 60, 5)).toEqual({
      rowCount: 60,
      listedCount: 5,
      withoutRows: 0,
      restarted: false,
    });
  });

  test("doesn't count a render with no new page", () => {
    const empty = countPagesWithoutRows(start, 40, 4);

    expect(countPagesWithoutRows(empty, 40, 4)).toBe(empty);
  });

  test("doesn't count the rows being cleared", () => {
    const paused = { ...start, withoutRows: 3 };

    expect(countPagesWithoutRows(paused, 0, 0)).toEqual({
      rowCount: 0,
      listedCount: 0,
      withoutRows: 0,
      restarted: false,
    });
  });

  test("starts again when fewer rows come back: it is another list", () => {
    const long = { rowCount: 60, listedCount: 10, withoutRows: 2, restarted: false };

    expect(countPagesWithoutRows(long, 20, 3).withoutRows).toBe(0);
    expect(countPagesWithoutRows(long, 20, 0).withoutRows).toBe(1);
  });
});

describe("restartPickerPages", () => {
  const paused = { rowCount: 20, listedCount: 10, withoutRows: 3, restarted: false };

  test("ends the pause right away", () => {
    expect(restartPickerPages(paused).withoutRows).toBe(0);
  });

  test("makes the next rows a first page, even when they are more than before", () => {
    const restarted = restartPickerPages(paused);

    expect(countPagesWithoutRows(restarted, 40, 3)).toEqual({
      rowCount: 40,
      listedCount: 3,
      withoutRows: 0,
      restarted: false,
    });
    expect(countPagesWithoutRows(restarted, 40, 0).withoutRows).toBe(1);
  });

  test("waits for the rows to change", () => {
    const restarted = restartPickerPages(paused);

    expect(countPagesWithoutRows(restarted, 20, 10)).toBe(restarted);
  });

  test("counts a first page with as many rows as before, once the load ended", () => {
    const restarted = restartPickerPages(paused);

    expect(countPagesWithoutRows(restarted, 20, 0, true)).toEqual({
      rowCount: 20,
      listedCount: 0,
      withoutRows: 1,
      restarted: false,
    });
    expect(countPagesWithoutRows(restarted, 20, 4, true).withoutRows).toBe(0);
  });

  test("the end of a load counts no page when the list wasn't replaced", () => {
    expect(countPagesWithoutRows(paused, 20, 10, true)).toBe(paused);
  });

  test("counts the pages after the first one as usual", () => {
    const first = countPagesWithoutRows(restartPickerPages(paused), 40, 3);

    expect(countPagesWithoutRows(first, 60, 3).withoutRows).toBe(1);
    expect(countPagesWithoutRows(first, 60, 4).withoutRows).toBe(0);
  });
});

describe("getPickerListHeight", () => {
  const minHeight = 144;
  const maxHeight = 420;

  test.each([
    { case: "a tall window", rowsHeight: 1000, room: 900, expected: maxHeight },
    { case: "rows shorter than the room", rowsHeight: 200, room: 900, expected: 200 },
    { case: "a short window", rowsHeight: 1000, room: 250, expected: 250 },
    { case: "no room left", rowsHeight: 1000, room: 50, expected: minHeight },
    { case: "fewer rows than the minimum", rowsHeight: 72, room: 50, expected: 72 },
    { case: "a room not measured yet", rowsHeight: 1000, room: undefined, expected: maxHeight },
  ])("$case: $expected", ({ rowsHeight, room, expected }) => {
    expect(getPickerListHeight({ rowsHeight, room, minHeight, maxHeight })).toBe(expected);
  });

  test("a minimum above the maximum wins", () => {
    expect(getPickerListHeight({ rowsHeight: 1000, room: 100, minHeight: 500, maxHeight })).toBe(
      500,
    );
  });
});

describe("getPickerListRoom", () => {
  test.each([
    { case: "the large modal", modalLarge: true, expected: 700 - 192 - 300 },
    { case: "the small modal", modalLarge: false, expected: 700 - 112 - 300 },
  ])("leaves the window minus $case and the rest of the picker", ({ modalLarge, expected }) => {
    expect(getPickerListRoom({ windowHeight: 700, modalLarge, aroundList: 300 })).toBe(expected);
  });

  test("is unknown until the rest of the picker is measured", () => {
    expect(getPickerListRoom({ windowHeight: 700, modalLarge: true, aroundList: undefined })).toBe(
      undefined,
    );
  });
});

describe("getPickerListMinHeight", () => {
  const sizes = { headerHeight: 48, rowHeight: 56, rowsHeight: 48 + 6 * 56 };

  test.each([
    {
      case: "rows, loading rows or an empty state",
      loadFailed: false,
      loadErrorHeight: undefined,
      expected: 48 + 2 * 56,
    },
    {
      case: "a load error not measured yet",
      loadFailed: true,
      loadErrorHeight: undefined,
      expected: 48 + 6 * 56,
    },
    {
      case: "a measured load error",
      loadFailed: true,
      loadErrorHeight: 230,
      expected: 48 + 230 + 96,
    },
  ])("$case: $expected", ({ loadFailed, loadErrorHeight, expected }) => {
    expect(getPickerListMinHeight({ ...sizes, loadFailed, loadErrorHeight })).toBe(expected);
  });
});
