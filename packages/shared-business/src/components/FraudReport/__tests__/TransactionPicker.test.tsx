import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { createFakeTransaction } from "../../../utils/fraudReport/fakeApi";
import { FraudReportPickerRow } from "../../../utils/fraudReport/picker";
import { TransactionPicker } from "../TransactionPicker";

// jsdom lays nothing out: the picker measures a width of 0 and shows its compact layout.

const VICTIM = "member-victim";

const createRow = (id: string, alreadyReported = false): FraudReportPickerRow => ({
  transaction: createFakeTransaction(id, "SepaCreditTransferOut"),
  cardAccountMembershipId: null,
  alreadyReported,
});

const listedRows = [createRow("first"), createRow("second"), createRow("third")];
// Already in a submitted case: passed by the app, never listed.
const rows = [...listedRows, createRow("reported", true)];

// PlainListView watches the end of the list, which jsdom doesn't provide.
class NoIntersectionObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

beforeEach(() => {
  vi.stubGlobal("IntersectionObserver", NoIntersectionObserver);
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

test("the compact layout's select all checkbox selects only the listed transactions", () => {
  const onConfirm = vi.fn();

  render(
    <TransactionPicker
      visible={true}
      selected={[]}
      rows={rows}
      victimAccountMembershipId={VICTIM}
      onSortChange={vi.fn()}
      onConfirm={onConfirm}
      onClose={vi.fn()}
    />,
  );

  const selectAll = screen.getByRole("checkbox", { name: "Select all transactions" });
  expect(selectAll.getAttribute("aria-checked")).toBe("false");

  fireEvent.click(screen.getByRole("checkbox", { name: /^Select Merchant first,/ }));
  expect(selectAll.getAttribute("aria-checked")).toBe("mixed");

  fireEvent.click(selectAll);
  expect(selectAll.getAttribute("aria-checked")).toBe("true");

  fireEvent.click(screen.getByRole("button", { name: "Confirm selection" }));
  expect(onConfirm).toHaveBeenCalledWith(listedRows.map(({ transaction }) => transaction));
});

test.each([
  { case: "no transaction is listed", rows: [], loadFailed: false },
  { case: "the rows failed to load", rows, loadFailed: true },
])("the compact layout's select all checkbox is disabled when $case", ({ rows, loadFailed }) => {
  render(
    <TransactionPicker
      visible={true}
      selected={[]}
      rows={rows}
      loadFailed={loadFailed}
      victimAccountMembershipId={VICTIM}
      onSortChange={vi.fn()}
      onConfirm={vi.fn()}
      onClose={vi.fn()}
    />,
  );

  expect(
    screen.getByRole("checkbox", { name: "Select all transactions" }).getAttribute("aria-disabled"),
  ).toBe("true");
});
