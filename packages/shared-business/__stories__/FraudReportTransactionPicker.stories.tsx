import { Meta, StoryObj } from "@storybook/react";
import { LakeButton } from "@swan-io/lake/src/components/LakeButton";
import { WithCurrentColor } from "@swan-io/lake/src/components/WithCurrentColor";
import { noop } from "@swan-io/lake/src/utils/function";
import { ComponentProps, useCallback, useEffect, useState } from "react";
import { StyleSheet } from "react-native";
import { expect, fn, waitFor, within } from "storybook/test";
import { FraudReportLayout } from "../src/components/FraudReport/FraudReportLayout";
import { TransactionPicker } from "../src/components/FraudReport/TransactionPicker";
import { TransactionsStep } from "../src/components/FraudReport/TransactionsStep";
import { createFakeTransaction, sortPickerRowsByDate } from "../src/utils/fraudReport/fakeApi";
import { FraudReportPickerRow } from "../src/utils/fraudReport/picker";
import {
  FraudReportPickerFilters,
  toExecutionDateBounds,
} from "../src/utils/fraudReport/pickerFilters";
import { MAX_TRANSACTIONS } from "../src/utils/fraudReport/transactions";
import { FraudReportTransactionType } from "../src/utils/fraudReport/types";

export default {
  title: "Fraud report/FraudReportTransactionPicker",
  component: TransactionPicker,
} as Meta<typeof TransactionPicker>;

const styles = StyleSheet.create({
  button: {
    alignSelf: "flex-start",
  },
});

type Props = ComponentProps<typeof TransactionPicker>;

const VICTIM = "member-victim";
const OTHER_MEMBER = "member-other";

const createRow = (
  id: string,
  type: FraudReportTransactionType,
  counterparty: string,
  value: string,
  executionDate: string,
  cardAccountMembershipId: string | null = null,
  alreadyReported = false,
): FraudReportPickerRow => ({
  transaction: createFakeTransaction(id, type, {
    counterparty,
    executionDate,
    amount: { value, currency: "EUR" },
  }),
  cardAccountMembershipId,
  alreadyReported,
});

const rewe = createRow(
  "abe8df9b-1877-46ac-8535-ed01d88be739",
  "SepaCreditTransferOut",
  "REWE",
  "3010.99",
  "2026-11-04T12:00:00.000Z",
);

const edeka = createRow(
  "1de6ae7d-d05e-4dc0-8ed8-7c98c9849d69",
  "CardOutDebit",
  "Edeka",
  "657.75",
  "2026-11-04T12:00:00.000Z",
  VICTIM,
);

const lidl = createRow(
  "79a640cb-6223-423c-8321-4192f73f668b",
  "SepaInstantCreditTransferOut",
  "Lidl",
  "9434.69",
  "2026-11-03T12:00:00.000Z",
);

const ikea = createRow(
  "43c985f1-3b87-4a0f-bc88-95f407044fd6",
  "InternationalCreditTransferOut",
  "IKEA",
  "8506.00",
  "2026-11-02T12:00:00.000Z",
);

const carrefour = createRow(
  "9f5ff0b7-f174-4d68-83ed-bb74dd5ba703",
  "InternalCreditTransferOut",
  "Carrefour",
  "7618.04",
  "2026-10-28T12:00:00.000Z",
);

// Paid with another member's card: never listed for this victim.
const auchan = createRow(
  "5f54ad6c-5bc1-4695-9618-7853831d3fa1",
  "CardOutDebit",
  "Auchan",
  "3807.38",
  "2026-10-21T12:00:00.000Z",
  OTHER_MEMBER,
);

const decathlon = createRow(
  "10a61629-b471-4a7f-881d-a305ca0b533f",
  "CardOutDebit",
  "Decathlon",
  "1121.39",
  "2026-10-12T12:00:00.000Z",
  VICTIM,
);

const primark = createRow(
  "1fd2498c-c04d-4b19-a3f8-a538d5e71145",
  "SepaCreditTransferOut",
  "Primark",
  "2490.86",
  "2026-06-27T12:00:00.000Z",
);

const asos = createRow(
  "ba94bd51-26f1-41c7-8ed4-1d893407a807",
  "SepaCreditTransferOut",
  "ASOS",
  "2713.16",
  "2026-07-26T12:00:00.000Z",
);

const tesco = createRow(
  "65d05cda-ab77-41cb-9286-a9f8b090672b",
  "SepaCreditTransferOut",
  "Tesco",
  "8565.22",
  "2026-07-26T12:00:00.000Z",
);

// Already in a submitted case.
const zara = createRow(
  "c3f1a9e2-6b7d-4e58-9a0c-2d4b8e6f1a73",
  "SepaCreditTransferOut",
  "Zara",
  "1450.00",
  "2026-10-30T12:00:00.000Z",
  null,
  true,
);

const rows = [rewe, edeka, lidl, ikea, carrefour, auchan, decathlon, primark, asos, tesco, zara];
const selected = [rewe.transaction, edeka.transaction];

const Picker = ({ rows: storyRows, onSortChange, ...props }: Props) => {
  const [direction, setDirection] = useState<"Asc" | "Desc">("Desc");

  return (
    <TransactionPicker
      {...props}
      rows={sortPickerRowsByDate(storyRows, direction)}
      onSortChange={next => {
        setDirection(next);
        onSortChange(next);
      }}
    />
  );
};

const render = ({
  rows: storyRows = rows,
  selected: storySelected = selected,
  victimAccountMembershipId = VICTIM,
  visible = true,
  onConfirm = noop,
  onClose = noop,
  onSortChange = noop,
  ...props
}: Partial<Props>) => (
  <WithCurrentColor variant="live">
    <Picker
      {...props}
      visible={visible}
      rows={storyRows}
      selected={storySelected}
      victimAccountMembershipId={victimAccountMembershipId}
      onConfirm={onConfirm}
      onClose={onClose}
      onSortChange={onSortChange}
    />
  </WithCurrentColor>
);

type Story = StoryObj<typeof TransactionPicker>;

const getRowCheckbox = (name: string) => within(document.body).getByRole("checkbox", { name });

const getRowLabels = () =>
  within(document.body)
    .getAllByRole("checkbox")
    .map(checkbox => checkbox.getAttribute("aria-label"))
    .filter(label => label !== "Select all transactions");

export const Default: Story = {
  args: { onConfirm: fn(), onClose: fn(), onSortChange: fn() },
  render,
  play: async ({ args, userEvent }) => {
    const modal = within(document.body);

    await waitFor(() => expect(modal.getByText("Select transactions")).toBeVisible());
    await expect(
      modal.getByText(
        `Select up to ${MAX_TRANSACTIONS} transactions. Transactions already reported, pending, or older than 13 months don't appear here.`,
      ),
    ).toBeVisible();
    await expect(modal.getByRole("checkbox", { name: "Select all transactions" })).toHaveAttribute(
      "aria-checked",
      "mixed",
    );
    await expect(getRowLabels()[0]).toMatch(/^Select REWE,/);

    await userEvent.click(modal.getByRole("columnheader", { name: "Date" }));

    await expect(args.onSortChange).toHaveBeenLastCalledWith("Asc");
    await waitFor(() => expect(getRowLabels()[0]).toMatch(/^Select Primark,/));
    await expect(getRowCheckbox("Select REWE, €3,010.99, 04/11/2026")).toHaveAttribute(
      "aria-checked",
      "true",
    );

    await userEvent.click(modal.getByRole("columnheader", { name: "Date" }));

    await expect(args.onSortChange).toHaveBeenLastCalledWith("Desc");
    await waitFor(() => expect(getRowLabels()[0]).toMatch(/^Select REWE,/));
  },
};

export const Mobile: Story = {
  args: { onConfirm: fn(), onClose: fn() },
  globals: { viewport: { value: "mobile1", isRotated: false } },
  render,
  play: async ({ args, userEvent }) => {
    const modal = within(document.body);

    await waitFor(() => expect(modal.getByText("REWE")).toBeVisible());
    const selectAll = modal.getByRole("checkbox", { name: "Select all transactions" });
    await expect(selectAll).toBeVisible();

    const squareLeft = (checkbox: HTMLElement) =>
      [checkbox, ...checkbox.querySelectorAll("*")]
        .map(element => element.getBoundingClientRect())
        .find(({ width, height }) => Math.round(width) === 16 && Math.round(height) === 16)?.left;

    await expect(squareLeft(selectAll)).toBeCloseTo(
      squareLeft(getRowCheckbox("Select Lidl, €9,434.69, 03/11/2026")) ?? 0,
      0,
    );

    await userEvent.click(getRowCheckbox("Select Lidl, €9,434.69, 03/11/2026"));
    await userEvent.click(modal.getByRole("button", { name: "Confirm selection" }));

    await expect(args.onConfirm).toHaveBeenCalledWith([...selected, lidl.transaction]);
  },
};

const shortScreenRows = Array.from({ length: 30 }, (_, index) =>
  createRow(
    `short-screen-${index}`,
    "SepaCreditTransferOut",
    `Merchant ${index + 1}`,
    `${index + 1}0.00`,
    "2026-11-01T12:00:00.000Z",
  ),
);

const expectInViewport = (element: HTMLElement) =>
  expect(element.getBoundingClientRect().bottom).toBeLessThanOrEqual(window.innerHeight);

// No scrolling container around the element (the modal's) has content out of view.
const expectNoScrollAround = (element: HTMLElement) => {
  const overflows: number[] = [];

  for (let parent = element.parentElement; parent != null; parent = parent.parentElement) {
    if (["auto", "scroll"].includes(getComputedStyle(parent).overflowY)) {
      overflows.push(parent.scrollHeight - parent.clientHeight);
    }
  }

  expect(overflows.length).toBeGreaterThan(0);
  expect(overflows.filter(overflow => overflow > 0)).toEqual([]);
};

const shortViewports = {
  viewport: {
    options: {
      shortMobile: {
        name: "390 x 700",
        styles: { width: "390px", height: "700px" },
        type: "mobile",
      },
      shorterMobile: {
        name: "390 x 600",
        styles: { width: "390px", height: "600px" },
        type: "mobile",
      },
      shortDesktop: {
        name: "1280 x 600",
        styles: { width: "1280px", height: "600px" },
        type: "desktop",
      },
      // The modal takes its large paddings while the picker still shows compact rows.
      shortTablet: {
        name: "900 x 800",
        styles: { width: "900px", height: "800px" },
        type: "tablet",
      },
    },
  },
};

const playShortScreen: Story["play"] = async ({ userEvent }) => {
  const modal = within(document.body);

  await userEvent.click(await modal.findByRole("checkbox", { name: "Select all transactions" }));

  const confirm = modal.getByRole("button", { name: "Confirm selection" });

  await waitFor(() => expectNoScrollAround(confirm));
  expectInViewport(confirm);
  expectInViewport(modal.getByText("€4,650.00"));
};

// The list shrinks so the total and "Confirm selection" stay in view without scrolling the modal.
export const ShortScreen: Story = {
  args: { rows: shortScreenRows, selected: [], onFiltersChange: fn() },
  globals: { viewport: { value: "shortMobile", isRotated: false } },
  parameters: { a11y: { test: "off" }, ...shortViewports },
  render,
  play: playShortScreen,
};

export const ShortTabletScreen: Story = {
  ...ShortScreen,
  globals: { viewport: { value: "shortTablet", isRotated: false } },
};

export const ShortDesktopScreen: Story = {
  ...ShortScreen,
  globals: { viewport: { value: "shortDesktop", isRotated: false } },
};

const expectConfirmInView = async () => {
  const confirm = await within(document.body).findByRole("button", { name: "Confirm selection" });

  await waitFor(() => expectNoScrollAround(confirm));
  expectInViewport(confirm);
};

// Loading rows shrink like rows.
export const LoadingOnShortScreen: Story = {
  args: { rows: [], loading: true },
  globals: { viewport: { value: "shortMobile", isRotated: false } },
  parameters: { a11y: { test: "off" }, ...shortViewports },
  render,
  play: expectConfirmInView,
};

// The empty state shrinks like rows: its message scrolls in the list.
export const EmptyOnShortScreen: Story = {
  args: { rows: [auchan] },
  globals: { viewport: { value: "shortMobile", isRotated: false } },
  parameters: { a11y: { test: "off" }, ...shortViewports },
  render,
  play: async () => {
    await within(document.body).findByText("No transactions to report");
    await expectConfirmInView();
  },
};

// The list doesn't shrink below what the load error needs: it and its "Try again" show whole.
export const LoadErrorOnShortScreen: Story = {
  args: { loadFailed: true, onRetry: fn() },
  globals: { viewport: { value: "shorterMobile", isRotated: false } },
  parameters: { a11y: { test: "off" }, ...shortViewports },
  render,
  play: async () => {
    const alert = await within(document.body).findByRole("alert");
    const list = alert.closest<HTMLElement>('[role="table"]');

    await expect(list).not.toBeNull();
    await waitFor(() =>
      expect(
        within(alert).getByRole("button", { name: "Try again" }).getBoundingClientRect().bottom,
      ).toBeLessThanOrEqual(list?.getBoundingClientRect().bottom ?? 0),
    );
  },
};

export const ToggleWithSpace: Story = {
  args: { onConfirm: fn(), onClose: fn() },
  render,
  play: async ({ userEvent }) => {
    await waitFor(() => expect(within(document.body).getByText("REWE")).toBeVisible());

    const lidlCheckbox = getRowCheckbox("Select Lidl, €9,434.69, 03/11/2026");
    lidlCheckbox.focus();
    await userEvent.keyboard(" ");
    await expect(lidlCheckbox).toHaveAttribute("aria-checked", "true");

    const selectAll = getRowCheckbox("Select all transactions");
    selectAll.focus();
    await userEvent.keyboard(" ");
    await expect(selectAll).toHaveAttribute("aria-checked", "true");
  },
};

export const Loading: Story = {
  args: { rows: [], selected: [], loading: true },
  render,
};

export const LoadingMore: Story = {
  args: { rows: [rewe, edeka, lidl], loading: true, hasMore: true },
  parameters: { a11y: { test: "off" } },
  render,
};

const otherMemberCard = (id: string) =>
  createRow(id, "CardOutDebit", "Auchan", "12.00", "2026-10-21T12:00:00.000Z", OTHER_MEMBER);

const pages = [
  [otherMemberCard("page-1")],
  [otherMemberCard("page-2")],
  [otherMemberCard("page-3")],
  [otherMemberCard("page-4")],
  [rewe],
];

const Paged = ({ pages: storyPages }: { pages: FraudReportPickerRow[][] }) => {
  const [count, setCount] = useState(1);

  // Stable, like an app's callback: the list calls it once, when its end comes into view.
  const onEndReached = useCallback(
    () => setCount(value => Math.min(value + 1, storyPages.length)),
    [storyPages],
  );

  return render({
    rows: storyPages.slice(0, count).flat(),
    selected: [],
    hasMore: count < storyPages.length,
    onEndReached,
  });
};

// The first four pages only hold another member's card payments. The picker asks for three of
// them on its own, then waits for the user: it never pages through a whole account by itself.
export const PagesWithoutRows: Story = {
  parameters: { a11y: { test: "off" } },
  render: () => <Paged pages={pages} />,
  play: async ({ userEvent }) => {
    const modal = within(document.body);
    const loadMore = await modal.findByRole("button", { name: "Load more transactions" });

    // The modal may still be fading in.
    await waitFor(() => expect(modal.getByText("No transactions found yet")).toBeVisible());
    await expect(modal.queryByText("REWE")).toBeNull();
    await expect(modal.getByRole("checkbox", { name: "Select all transactions" })).toHaveAttribute(
      "aria-disabled",
      "true",
    );

    await userEvent.click(loadMore);

    await waitFor(() => expect(modal.getByText("REWE")).toBeVisible());
    await expect(modal.queryByText("No transactions found yet")).toBeNull();
    await expect(
      modal.getByRole("checkbox", { name: "Select all transactions" }),
    ).not.toHaveAttribute("aria-disabled", "true");
    await expect(modal.queryByRole("button", { name: "Load more transactions" })).toBeNull();
    await expect(modal.queryByText("Auchan")).toBeNull();
  },
};

const transfer = (id: string, counterparty: string) =>
  createRow(id, "SepaCreditTransferOut", counterparty, "10.00", "2026-09-01T12:00:00.000Z");

const longPages = [
  Array.from({ length: 20 }, (_, index) => transfer(`long-${index}`, `Shop ${index}`)),
  [otherMemberCard("long-page-2")],
  [otherMemberCard("long-page-3")],
  [transfer("long-last", "Last shop")],
];

// The list is already longer than its height: sparse pages after it are still asked for.
export const SparsePagesAfterLongList: Story = {
  parameters: { a11y: { test: "off" } },
  render: () => <Paged pages={longPages} />,
  play: async () => {
    const modal = within(document.body);

    await waitFor(() => expect(modal.getByText("Shop 0")).toBeVisible());
    await expect(modal.queryByText("Last shop")).toBeNull();

    modal.getByText("Shop 19").scrollIntoView();

    await waitFor(() => expect(modal.getByText("Last shop")).toBeInTheDocument());
  },
};

export const LastPage: Story = {
  args: { rows: [rewe], selected: [], hasMore: false, onEndReached: fn() },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args }) => {
    const modal = within(document.body);

    await waitFor(() => expect(modal.getByText("REWE")).toBeVisible());
    await expect(args.onEndReached).not.toHaveBeenCalled();
  },
};

export const NoTransactions: Story = {
  args: { rows: [auchan], selected: [] },
  render,
  play: async () => {
    const modal = within(document.body);

    await waitFor(() => expect(modal.getByText("No transactions to report")).toBeVisible());
    await expect(modal.queryByText("Auchan")).toBeNull();
    await expect(
      modal.getByRole("heading", { name: "Select transactions" }).parentElement,
    ).toHaveTextContent(/^Select transactions$/);
    await expect(modal.getByRole("checkbox", { name: "Select all transactions" })).toHaveAttribute(
      "aria-disabled",
      "true",
    );
    await expect(modal.getByText("Paid to")).toBeVisible();
    await expect(modal.getByRole("button", { name: "Confirm selection" })).toBeDisabled();
  },
};

export const LoadError: Story = {
  args: { loadFailed: true, hasMore: true, onRetry: fn(), onEndReached: fn() },
  render,
  play: async ({ args, userEvent }) => {
    const modal = within(document.body);
    const alert = await modal.findByRole("alert");

    await waitFor(() => expect(alert).toBeVisible());
    await expect(alert).toHaveTextContent("No transactions");
    await expect(alert).toHaveTextContent("We couldn't load the transactions. Try again.");
    await expect(modal.queryByText("REWE")).toBeNull();
    await expect(modal.getByText("Paid to")).toBeVisible();
    await expect(args.onEndReached).not.toHaveBeenCalled();

    await expect(modal.getByRole("checkbox", { name: "Select all transactions" })).toHaveAttribute(
      "aria-disabled",
      "true",
    );
    await userEvent.click(modal.getByRole("checkbox", { name: "Select all transactions" }));
    await expect(modal.getByText("€3,668.74")).toBeVisible();

    await userEvent.click(modal.getByRole("button", { name: "Try again" }));
    await expect(args.onRetry).toHaveBeenCalledTimes(1);
  },
};

export const LoadErrorWithoutRetry: Story = {
  args: { loadFailed: true },
  parameters: { a11y: { test: "off" } },
  render,
  play: async () => {
    const modal = within(document.body);

    await expect(await modal.findByRole("alert")).toHaveTextContent(
      "We couldn't load the transactions. Try again.",
    );
    await expect(modal.queryByRole("button", { name: "Try again" })).toBeNull();
  },
};

export const LoadErrorWhileRetrying: Story = {
  args: { loadFailed: true, loading: true, onRetry: fn() },
  render,
  play: async () => {
    const modal = within(document.body);

    await expect(await modal.findByRole("button", { name: "Try again" })).toHaveAttribute(
      "aria-busy",
      "true",
    );
    await expect(modal.getByRole("alert")).toHaveTextContent(
      "We couldn't load the transactions. Try again.",
    );
  },
};

const Retried = ({ fails, onClose }: { fails: boolean; onClose?: () => void }) => {
  const [state, setState] = useState<"failed" | "retrying" | "loaded">("failed");

  useEffect(() => {
    if (state === "retrying") {
      const timeout = setTimeout(() => setState(fails ? "failed" : "loaded"), 500);
      return () => clearTimeout(timeout);
    }
  }, [fails, state]);

  return render({
    selected: [],
    loadFailed: state !== "loaded",
    loading: state === "retrying",
    onRetry: () => setState("retrying"),
    onClose,
  });
};

export const RetryAfterLoadError: Story = {
  parameters: { a11y: { test: "off" } },
  render: () => <Retried fails={false} />,
  play: async ({ userEvent }) => {
    const modal = within(document.body);

    const tryAgain = await modal.findByRole("button", { name: "Try again" });
    await waitFor(() => expect(document.activeElement).not.toBe(document.body));
    tryAgain.focus();
    await userEvent.keyboard("{Enter}");

    await waitFor(() => expect(modal.getByText("REWE")).toBeVisible());
    await expect(modal.queryByRole("alert")).toBeNull();
    await waitFor(() => expect(modal.getByRole("table")).toHaveFocus());
    await expect(modal.getByRole("table")).toHaveTextContent("REWE");
  },
};

export const RetryFailsAgain: Story = {
  args: { onClose: fn() },
  parameters: { a11y: { test: "off" } },
  render: ({ onClose }) => <Retried fails={true} onClose={onClose} />,
  play: async ({ args, userEvent }) => {
    const modal = within(document.body);

    const tryAgain = await modal.findByRole("button", { name: "Try again" });
    await waitFor(() => expect(document.activeElement).not.toBe(document.body));
    tryAgain.focus();
    await userEvent.keyboard("{Enter}");
    await waitFor(() =>
      expect(modal.getByRole("button", { name: "Try again" })).toHaveAttribute("aria-busy", "true"),
    );
    await waitFor(() => expect(modal.getByRole("table")).toHaveFocus());
    await expect(modal.getByRole("alert")).not.toHaveFocus();

    await waitFor(() =>
      expect(modal.getByRole("button", { name: "Try again" })).toHaveAttribute(
        "aria-busy",
        "false",
      ),
    );

    await waitFor(() => expect(modal.getByRole("alert")).toHaveFocus());
    await userEvent.keyboard("{Escape}");
    await expect(args.onClose).toHaveBeenCalledTimes(1);
  },
};

export const VictimFilter: Story = {
  args: {},
  parameters: { a11y: { test: "off" } },
  render,
  play: async () => {
    const modal = within(document.body);

    await waitFor(() => expect(modal.getByText("Edeka")).toBeVisible());
    await expect(modal.getByText("Decathlon")).toBeVisible();
    await expect(modal.getByText("REWE")).toBeVisible();
    await expect(modal.queryByText("Auchan")).toBeNull();
    await expect(modal.getAllByRole("checkbox")).toHaveLength(10);
  },
};

export const OtherVictim: Story = {
  args: { victimAccountMembershipId: OTHER_MEMBER, selected: [] },
  parameters: { a11y: { test: "off" } },
  render,
  play: async () => {
    const modal = within(document.body);

    await waitFor(() => expect(modal.getByText("Auchan")).toBeVisible());
    await expect(modal.getByText("REWE")).toBeVisible();
    await expect(modal.queryByText("Edeka")).toBeNull();
    await expect(modal.queryByText("Decathlon")).toBeNull();
  },
};

export const ReportedHidden: Story = {
  args: { rows: [rewe, zara], selected: [], onConfirm: fn() },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, userEvent }) => {
    const modal = within(document.body);

    await waitFor(() => expect(modal.getByText("REWE")).toBeVisible());
    await expect(modal.queryByText("Zara")).toBeNull();
    await expect(
      modal.getByRole("heading", { name: "Select transactions" }).parentElement,
    ).toHaveTextContent(/^Select transactions1$/);

    await userEvent.click(getRowCheckbox("Select all transactions"));
    await userEvent.click(modal.getByRole("button", { name: "Confirm selection" }));

    await expect(args.onConfirm).toHaveBeenCalledWith([rewe.transaction]);
  },
};

export const StartsFromSelection: Story = {
  args: {},
  parameters: { a11y: { test: "off" } },
  render,
  play: async () => {
    const modal = within(document.body);

    await waitFor(() => expect(modal.getByText("€3,668.74")).toBeVisible());
    await expect(getRowCheckbox("Select REWE, €3,010.99, 04/11/2026")).toHaveAttribute(
      "aria-checked",
      "true",
    );
    await expect(getRowCheckbox("Select Edeka, €657.75, 04/11/2026")).toHaveAttribute(
      "aria-checked",
      "true",
    );
    await expect(getRowCheckbox("Select Lidl, €9,434.69, 03/11/2026")).toHaveAttribute(
      "aria-checked",
      "false",
    );
    await expect(modal.getByText("2")).toBeVisible();
  },
};

export const ToggleRows: Story = {
  args: { onConfirm: fn() },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, userEvent }) => {
    const modal = within(document.body);
    const lidlCheckbox = await modal.findByRole("checkbox", {
      name: "Select Lidl, €9,434.69, 03/11/2026",
    });

    await userEvent.click(lidlCheckbox);

    await expect(lidlCheckbox).toHaveAttribute("aria-checked", "true");
    await waitFor(() => expect(modal.getByText("€13,103.43")).toBeVisible());
    await expect(modal.getByText("3")).toBeVisible();

    await userEvent.click(getRowCheckbox("Select REWE, €3,010.99, 04/11/2026"));

    await waitFor(() => expect(modal.getByText("€10,092.44")).toBeVisible());
    await expect(modal.getByText("2")).toBeVisible();
    await expect(args.onConfirm).not.toHaveBeenCalled();

    await userEvent.click(modal.getByRole("button", { name: "Confirm selection" }));

    await expect(args.onConfirm).toHaveBeenCalledTimes(1);
    await expect(args.onConfirm).toHaveBeenCalledWith([edeka.transaction, lidl.transaction]);
  },
};

export const SelectAll: Story = {
  args: { onConfirm: fn(), rows: [rewe, edeka, lidl, auchan] },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, userEvent }) => {
    const modal = within(document.body);
    const selectAll = await modal.findByRole("checkbox", { name: "Select all transactions" });

    await userEvent.click(selectAll);

    await expect(selectAll).toHaveAttribute("aria-checked", "true");
    await waitFor(() => expect(modal.getByText("€13,103.43")).toBeVisible());

    await userEvent.click(modal.getByRole("button", { name: "Confirm selection" }));

    await expect(args.onConfirm).toHaveBeenLastCalledWith([
      rewe.transaction,
      edeka.transaction,
      lidl.transaction,
    ]);

    await userEvent.click(selectAll);

    await expect(selectAll).toHaveAttribute("aria-checked", "false");
    await waitFor(() => expect(modal.getByText("€0.00")).toBeVisible());
    await expect(modal.getByRole("button", { name: "Confirm selection" })).toBeDisabled();

    await userEvent.click(modal.getByRole("button", { name: "Confirm selection" }));

    await expect(args.onConfirm).toHaveBeenCalledTimes(1);

    await userEvent.click(getRowCheckbox("Select Lidl, €9,434.69, 03/11/2026"));

    await expect(modal.getByRole("button", { name: "Confirm selection" })).toBeEnabled();
  },
};

// The step selected Tesco from a page the picker hasn't loaded: it stays in the selection.
export const KeepsRowsNotListed: Story = {
  args: { onConfirm: fn(), rows: [rewe, lidl], selected: [tesco.transaction, rewe.transaction] },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, userEvent }) => {
    const modal = within(document.body);

    await waitFor(() => expect(modal.getByText("€11,576.21")).toBeVisible());

    await userEvent.click(getRowCheckbox("Select REWE, €3,010.99, 04/11/2026"));
    await userEvent.click(getRowCheckbox("Select Lidl, €9,434.69, 03/11/2026"));
    await userEvent.click(modal.getByRole("button", { name: "Confirm selection" }));

    await expect(args.onConfirm).toHaveBeenCalledWith([tesco.transaction, lidl.transaction]);
  },
};

export const Close: Story = {
  args: { onConfirm: fn(), onClose: fn(), onSortChange: fn() },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, userEvent }) => {
    const modal = within(document.body);

    await userEvent.click(
      await modal.findByRole("checkbox", { name: "Select Lidl, €9,434.69, 03/11/2026" }),
    );
    await userEvent.click(modal.getByRole("columnheader", { name: "Date" }));
    await userEvent.click(modal.getByRole("button", { name: "Close" }));

    await expect(args.onClose).toHaveBeenCalledTimes(1);
    await expect(args.onSortChange).toHaveBeenLastCalledWith("Desc");

    await userEvent.keyboard("{Escape}");

    await expect(args.onClose).toHaveBeenCalledTimes(2);
    await expect(args.onConfirm).not.toHaveBeenCalled();
  },
};

const InStep = ({ onNext }: { onNext: ComponentProps<typeof TransactionsStep>["onNext"] }) => (
  <WithCurrentColor variant="live">
    <FraudReportLayout activeStep="Transactions" detailsSteps={[]}>
      <TransactionsStep
        values={{ transactions: selected }}
        onNext={onNext}
        onPrevious={noop}
        renderPicker={props => (
          <Picker {...props} rows={rows} victimAccountMembershipId={VICTIM} onSortChange={noop} />
        )}
      />
    </FraudReportLayout>
  </WithCurrentColor>
);

export const InTransactionsStep: StoryObj<typeof InStep> = {
  args: { onNext: fn() },
  parameters: { a11y: { test: "off" } },
  render: args => <InStep {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const modal = within(document.body);

    await userEvent.click(canvas.getByRole("button", { name: "Select transactions" }));
    await userEvent.click(await modal.findByRole("checkbox", { name: /^Select Lidl/ }));
    await userEvent.click(modal.getByRole("button", { name: "Close" }));

    await waitFor(() => expect(modal.queryByRole("checkbox", { name: /^Select Lidl/ })).toBeNull());
    await expect(canvas.queryByText("Lidl")).toBeNull();

    await userEvent.click(canvas.getByRole("button", { name: "Select transactions" }));

    await expect(await modal.findByRole("checkbox", { name: /^Select Lidl/ })).toHaveAttribute(
      "aria-checked",
      "false",
    );

    await userEvent.click(modal.getByRole("checkbox", { name: /^Select Lidl/ }));
    await userEvent.click(modal.getByRole("checkbox", { name: /^Select REWE/ }));
    await userEvent.click(modal.getByRole("button", { name: "Confirm selection" }));

    await waitFor(() =>
      expect(modal.queryByRole("button", { name: "Confirm selection" })).toBeNull(),
    );
    await expect(await canvas.findByText("Lidl")).toBeVisible();
    await expect(canvas.queryByText("REWE")).toBeNull();

    await userEvent.click(canvas.getByRole("button", { name: "Continue" }));

    await expect(args.onNext).toHaveBeenCalledWith({
      transactions: [edeka.transaction, lidl.transaction],
    });
  },
};

// Two more transactions than a report takes.
const manyRows = Array.from({ length: MAX_TRANSACTIONS + 2 }, (_, index) =>
  transfer(`many-${index}`, `Shop ${index + 1}`),
);

const LIMIT_MESSAGE = `You can report up to ${MAX_TRANSACTIONS} transactions at a time.`;

// Over the limit, the picker says how many transactions to remove and doesn't confirm.
export const OverLimit: Story = {
  args: {
    onConfirm: fn(),
    rows: manyRows,
    selected: manyRows.map(({ transaction }) => transaction),
  },
  render,
  play: async ({ args, userEvent }) => {
    const modal = within(document.body);
    const confirm = await modal.findByRole("button", { name: "Confirm selection" });

    await waitFor(() =>
      expect(modal.getByText(`${LIMIT_MESSAGE} Remove 2 to continue.`)).toBeVisible(),
    );
    const alert = modal.getByRole("alert");

    await expect(alert).toHaveTextContent(`${LIMIT_MESSAGE} Remove 2 to continue.`);
    await expect(modal.getByRole("table").compareDocumentPosition(alert)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
    await expect(alert.compareDocumentPosition(modal.getByText(/^Transactions selected:/))).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
    await expect(confirm).toBeDisabled();

    const selectedCount = (count: number) =>
      within(modal.getByText(/^Transactions selected:/)).getByText(String(count));
    const overLimitColor = getComputedStyle(selectedCount(MAX_TRANSACTIONS + 2)).color;

    await userEvent.click(confirm);

    await expect(args.onConfirm).not.toHaveBeenCalled();

    await userEvent.click(getRowCheckbox("Select Shop 1, €10.00, 01/09/2026"));

    await expect(modal.getByText(`${LIMIT_MESSAGE} Remove 1 to continue.`)).toBeVisible();
    await expect(confirm).toBeDisabled();

    await userEvent.click(getRowCheckbox("Select Shop 2, €10.00, 01/09/2026"));

    await expect(modal.queryByRole("alert")).toBeNull();
    await expect(confirm).toBeEnabled();
    // The count is no longer in the colour of an error.
    await expect(getComputedStyle(selectedCount(MAX_TRANSACTIONS)).color).not.toBe(overLimitColor);

    await userEvent.click(confirm);

    await expect(args.onConfirm).toHaveBeenCalledWith(
      manyRows.slice(2).map(({ transaction }) => transaction),
    );
  },
};

export const OverLimitMobile: Story = {
  args: OverLimit.args,
  globals: { viewport: { value: "mobile1", isRotated: false } },
  render,
  play: async () => {
    const modal = within(document.body);

    await waitFor(() =>
      expect(modal.getByText(`${LIMIT_MESSAGE} Remove 2 to continue.`)).toBeVisible(),
    );
    await expect(modal.getByRole("button", { name: "Confirm selection" })).toBeDisabled();
  },
};

// "Select all" can go over the limit: the user then unticks the rows to leave out.
export const SelectAllOverLimit: Story = {
  args: { onConfirm: fn(), rows: manyRows, selected: [] },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ userEvent }) => {
    const modal = within(document.body);
    const confirm = await modal.findByRole("button", { name: "Confirm selection" });

    await expect(confirm).toBeDisabled();

    await userEvent.click(await modal.findByRole("checkbox", { name: "Select all transactions" }));

    await expect(modal.getByText(`${LIMIT_MESSAGE} Remove 2 to continue.`)).toBeVisible();
    await expect(confirm).toBeDisabled();
  },
};

// The step already holds as many transactions as a report takes, none of them listed here:
// they count, so one more is one too many.
export const StepRowsCountInTheLimit: Story = {
  args: {
    onConfirm: fn(),
    rows: [rewe, lidl],
    selected: manyRows.slice(0, MAX_TRANSACTIONS).map(({ transaction }) => transaction),
  },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ userEvent }) => {
    const modal = within(document.body);
    const confirm = await modal.findByRole("button", { name: "Confirm selection" });

    await waitFor(() => expect(modal.getByText("REWE")).toBeVisible());
    await expect(confirm).toBeEnabled();
    await expect(modal.queryByText(LIMIT_MESSAGE, { exact: false })).toBeNull();

    await userEvent.click(getRowCheckbox("Select REWE, €3,010.99, 04/11/2026"));

    await expect(modal.getByText(`${LIMIT_MESSAGE} Remove 1 to continue.`)).toBeVisible();
    await expect(confirm).toBeDisabled();

    await userEvent.click(getRowCheckbox("Select REWE, €3,010.99, 04/11/2026"));

    await expect(modal.queryByRole("alert")).toBeNull();
    await expect(confirm).toBeEnabled();
  },
};

// What an app's query does with the filters, on the fixtures.
const matchesFilters = (
  { transaction }: FraudReportPickerRow,
  { search, amount, types, ...dates }: FraudReportPickerFilters,
) => {
  const { isAfterExecutionDate, isBeforeExecutionDate } = toExecutionDateBounds(dates);
  const text = search?.toLowerCase();

  return (
    (text == null ||
      transaction.counterparty.toLowerCase().includes(text) ||
      transaction.id.includes(text)) &&
    (amount == null || Number(transaction.amount.value) === Number(amount)) &&
    (types == null || types.includes(transaction.type)) &&
    (isAfterExecutionDate == null || transaction.executionDate >= isAfterExecutionDate) &&
    (isBeforeExecutionDate == null || transaction.executionDate < isBeforeExecutionDate)
  );
};

const Filtered = ({ rows: storyRows = rows, onFiltersChange, ...props }: Partial<Props>) => {
  const [filters, setFilters] = useState<FraudReportPickerFilters>({});

  return render({
    ...props,
    rows: storyRows.filter(row => matchesFilters(row, filters)),
    onFiltersChange: next => {
      setFilters(next);
      onFiltersChange?.(next);
    },
  });
};

const filterArgs = { onConfirm: fn(), onClose: fn(), onFiltersChange: fn() };

export const Filters: Story = {
  args: filterArgs,
  render: args => <Filtered {...args} />,
  play: async () => {
    const modal = within(document.body);

    await waitFor(() => expect(modal.getByRole("button", { name: "Start date" })).toBeVisible());
    await expect(modal.getByRole("button", { name: "End date" })).toBeVisible();
    await expect(modal.getByRole("button", { name: "Amount" })).toBeVisible();
    await expect(modal.getByRole("button", { name: "Payment method" })).toBeVisible();
    await expect(modal.getByRole("searchbox", { name: "Search" })).toBeVisible();
  },
};

export const FiltersMobile: Story = {
  args: filterArgs,
  globals: { viewport: { value: "mobile1", isRotated: false } },
  render: args => <Filtered {...args} />,
  play: async () => {
    const modal = within(document.body);

    await waitFor(() => expect(modal.getByRole("button", { name: "Start date" })).toBeVisible());
    await expect(modal.getByRole("searchbox", { name: "Search" })).toBeVisible();
  },
};

export const FilterByPaymentMethod: Story = {
  args: filterArgs,
  render: args => <Filtered {...args} />,
  play: async ({ args, userEvent }) => {
    const modal = within(document.body);

    await waitFor(() => expect(modal.getByText("REWE")).toBeVisible());
    await userEvent.click(modal.getByRole("button", { name: "Payment method" }));
    await userEvent.click(await modal.findByRole("checkbox", { name: "Internal transfer" }));

    await expect(args.onFiltersChange).toHaveBeenLastCalledWith({
      types: ["InternalCreditTransferOut"],
    });

    await userEvent.click(modal.getByRole("checkbox", { name: "Card" }));

    // In the order of the list, not of the ticks.
    await expect(args.onFiltersChange).toHaveBeenLastCalledWith({
      types: ["CardOutDebit", "InternalCreditTransferOut"],
    });
    await expect(args.onFiltersChange).toHaveBeenCalledTimes(2);

    await waitFor(() => expect(modal.queryByText("REWE")).toBeNull());
    await expect(modal.getByText("Edeka")).toBeVisible();
    await expect(modal.getByText("Carrefour")).toBeVisible();
    await expect(modal.getByText("Card, Internal transfer")).toBeVisible();

    await userEvent.click(modal.getByRole("checkbox", { name: "Card" }));

    await expect(args.onFiltersChange).toHaveBeenLastCalledWith({
      types: ["InternalCreditTransferOut"],
    });
  },
};

export const FilterByAmount: Story = {
  args: filterArgs,
  parameters: { a11y: { test: "off" } },
  render: args => <Filtered {...args} />,
  play: async ({ args, userEvent }) => {
    const modal = within(document.body);

    await waitFor(() => expect(modal.getByText("REWE")).toBeVisible());
    await userEvent.click(modal.getByRole("button", { name: "Amount" }));

    const input = await modal.findByRole("textbox", { name: "Amount" });

    await userEvent.type(input, "abc");
    await userEvent.click(modal.getByRole("button", { name: "Apply" }));

    await expect(modal.getByText("Enter a valid amount.")).toBeVisible();
    await expect(args.onFiltersChange).not.toHaveBeenCalled();

    await userEvent.clear(input);
    await userEvent.type(input, "657,75");
    await userEvent.click(modal.getByRole("button", { name: "Apply" }));

    await expect(args.onFiltersChange).toHaveBeenCalledWith({ amount: "657.75" });
    await expect(args.onFiltersChange).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(modal.queryByText("REWE")).toBeNull());
    await expect(modal.getByText("Edeka")).toBeVisible();
  },
};

export const FilterByDate: Story = {
  args: filterArgs,
  parameters: { a11y: { test: "off" } },
  render: args => <Filtered {...args} />,
  play: async ({ args, userEvent }) => {
    const modal = within(document.body);

    await waitFor(() => expect(modal.getByText("REWE")).toBeVisible());
    await userEvent.click(modal.getByRole("button", { name: "Start date" }));
    await userEvent.type(await modal.findByRole("textbox", { name: "Start date" }), "03112026");
    await userEvent.click(modal.getByRole("button", { name: "Apply" }));

    await expect(args.onFiltersChange).toHaveBeenLastCalledWith({ fromDate: "2026-11-03" });
    await waitFor(() => expect(modal.queryByText("IKEA")).toBeNull());
    await expect(modal.getByText("Lidl")).toBeVisible();

    // The range can't end before it starts.
    await userEvent.click(modal.getByRole("button", { name: "End date" }));

    const to = await modal.findByRole("textbox", { name: "End date" });

    await userEvent.type(to, "02112026");
    await userEvent.click(modal.getByRole("button", { name: "Apply" }));

    await expect(
      modal.getByText("The start date must be on or before the end date."),
    ).toBeVisible();
    await expect(args.onFiltersChange).toHaveBeenCalledTimes(1);

    await userEvent.clear(to);
    await userEvent.type(to, "03112026");
    await userEvent.click(modal.getByRole("button", { name: "Apply" }));

    await expect(args.onFiltersChange).toHaveBeenLastCalledWith({
      fromDate: "2026-11-03",
      toDate: "2026-11-03",
    });
    await waitFor(() => expect(modal.queryByText("REWE")).toBeNull());
    await expect(modal.getByText("Lidl")).toBeVisible();

    // A cleared date doesn't come back when the chip is opened again, and applying nothing
    // changes nothing.
    await userEvent.click(modal.getByRole("button", { name: "Clear the filter: End date" }));

    await expect(args.onFiltersChange).toHaveBeenLastCalledWith({ fromDate: "2026-11-03" });

    await userEvent.click(modal.getByRole("button", { name: "End date" }));

    await expect(await modal.findByRole("textbox", { name: "End date" })).toHaveValue("");

    await userEvent.click(modal.getByRole("button", { name: "Apply" }));

    await waitFor(() => expect(modal.queryByRole("textbox", { name: "End date" })).toBeNull());
    await expect(args.onFiltersChange).toHaveBeenCalledTimes(3);
  },
};

export const ClearFilters: Story = {
  args: filterArgs,
  parameters: { a11y: { test: "off" } },
  render: args => <Filtered {...args} />,
  play: async ({ args, userEvent }) => {
    const modal = within(document.body);

    await waitFor(() => expect(modal.getByText("REWE")).toBeVisible());

    const tick = async (name: string) => {
      await userEvent.click(modal.getByRole("button", { name: "Payment method" }));
      await userEvent.click(await modal.findByRole("checkbox", { name }));
      await userEvent.keyboard("{Escape}");
      await waitFor(() => expect(modal.queryByRole("checkbox", { name })).toBeNull());
    };

    const setAmount = async () => {
      await userEvent.click(modal.getByRole("button", { name: "Amount" }));
      await userEvent.type(await modal.findByRole("textbox", { name: "Amount" }), "12{Enter}");
    };

    await tick("Card");
    await setAmount();

    await expect(args.onFiltersChange).toHaveBeenLastCalledWith({
      amount: "12",
      types: ["CardOutDebit"],
    });

    await userEvent.click(modal.getByRole("button", { name: "Clear the filter: Amount" }));

    await expect(args.onFiltersChange).toHaveBeenLastCalledWith({ types: ["CardOutDebit"] });

    await setAmount();
    await userEvent.type(modal.getByRole("searchbox", { name: "Search" }), "edeka");
    await waitFor(() =>
      expect(args.onFiltersChange).toHaveBeenLastCalledWith({
        search: "edeka",
        amount: "12",
        types: ["CardOutDebit"],
      }),
    );

    // Clearing a chip keeps the search and the other chips, and the focus stays on the chip.
    await userEvent.click(modal.getByRole("button", { name: "Clear the filter: Amount" }));

    await expect(args.onFiltersChange).toHaveBeenLastCalledWith({
      search: "edeka",
      types: ["CardOutDebit"],
    });
    await expect(modal.getByRole("button", { name: "Amount" })).toHaveFocus();

    await userEvent.click(modal.getByRole("button", { name: "Clear the filter: Payment method" }));

    await expect(args.onFiltersChange).toHaveBeenLastCalledWith({ search: "edeka" });

    await userEvent.click(modal.getByRole("button", { name: "Clear the search" }));

    await expect(args.onFiltersChange).toHaveBeenLastCalledWith({});
    await waitFor(() => expect(modal.getByText("REWE")).toBeVisible());
  },
};

export const Search: Story = {
  args: filterArgs,
  parameters: { a11y: { test: "off" } },
  render: args => <Filtered {...args} />,
  play: async ({ args, userEvent }) => {
    const modal = within(document.body);

    await waitFor(() => expect(modal.getByText("REWE")).toBeVisible());
    await userEvent.type(modal.getByRole("searchbox", { name: "Search" }), " lidl ");

    // Nothing is sent while the user types.
    await expect(args.onFiltersChange).not.toHaveBeenCalled();

    await waitFor(() => expect(args.onFiltersChange).toHaveBeenCalledWith({ search: "lidl" }));
    await expect(args.onFiltersChange).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(modal.queryByText("REWE")).toBeNull());
    await expect(modal.getByText("Lidl")).toBeVisible();
  },
};

export const SearchWithoutMatch: Story = {
  args: filterArgs,
  parameters: { a11y: { test: "off" } },
  render: args => <Filtered {...args} />,
  play: async ({ userEvent }) => {
    const modal = within(document.body);

    await waitFor(() => expect(modal.getByText("REWE")).toBeVisible());
    await userEvent.type(modal.getByRole("searchbox", { name: "Search" }), "nothing");

    await waitFor(() => expect(modal.getByText("No transactions match your search")).toBeVisible());
    await expect(modal.getByRole("searchbox", { name: "Search" })).toBeVisible();
    await expect(modal.getByRole("checkbox", { name: "Select all transactions" })).toHaveAttribute(
      "aria-disabled",
      "true",
    );
  },
};

export const SearchWithoutMatchOnShortScreen: Story = {
  ...SearchWithoutMatch,
  globals: { viewport: { value: "shortMobile", isRotated: false } },
  parameters: { a11y: { test: "off" }, ...shortViewports },
  play: async context => {
    await SearchWithoutMatch.play?.(context);
    await expectConfirmInView();
  },
};

// REWE is selected, then filtered out of the list: it stays selected, counted and confirmed.
export const SelectionSurvivesFilters: Story = {
  args: filterArgs,
  parameters: { a11y: { test: "off" } },
  render: args => <Filtered {...args} />,
  play: async ({ args, userEvent }) => {
    const modal = within(document.body);

    await waitFor(() => expect(modal.getByText("REWE")).toBeVisible());
    await userEvent.click(modal.getByRole("button", { name: "Payment method" }));
    await userEvent.click(await modal.findByRole("checkbox", { name: "Internal transfer" }));
    await userEvent.keyboard("{Escape}");

    await waitFor(() => expect(modal.queryByText("REWE")).toBeNull());
    // REWE (€3,010.99) and Edeka (€657.75) are still counted.
    await expect(modal.getByText("€3,668.74")).toBeVisible();

    await userEvent.click(getRowCheckbox("Select Carrefour, €7,618.04, 28/10/2026"));

    await expect(modal.getByText("€11,286.78")).toBeVisible();

    await userEvent.click(modal.getByRole("button", { name: "Confirm selection" }));

    await expect(args.onConfirm).toHaveBeenCalledWith([...selected, carrefour.transaction]);
  },
};

const Opener = (props: Partial<Props>) => {
  const [visible, setVisible] = useState(false);

  return (
    <>
      <LakeButton color="live" size="small" style={styles.button} onPress={() => setVisible(true)}>
        Open
      </LakeButton>

      {render({
        ...props,
        visible,
        onConfirm: () => setVisible(false),
        onClose: () => setVisible(false),
      })}
    </>
  );
};

export const OpenFromButton: Story = {
  parameters: { a11y: { test: "off" } },
  render: args => <Opener {...args} />,
};

const FilteredOpener = ({ onFiltersChange }: Pick<Props, "onFiltersChange">) => {
  const [filters, setFilters] = useState<FraudReportPickerFilters>({});

  return (
    <Opener
      rows={rows.filter(row => matchesFilters(row, filters))}
      onFiltersChange={next => {
        setFilters(next);
        onFiltersChange?.(next);
      }}
    />
  );
};

// Closing tells the app to drop the filters: the next opening lists every row again.
export const FiltersEndWithThePicker: StoryObj<typeof FilteredOpener> = {
  args: { onFiltersChange: fn() },
  parameters: { a11y: { test: "off" } },
  render: args => <FilteredOpener {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const modal = within(document.body);

    await userEvent.click(canvas.getByRole("button", { name: "Open" }));
    const search = await modal.findByRole("searchbox", { name: "Search" });

    // The modal moves the focus inside itself shortly after it opens: typing waits for that,
    // or the focus would leave the search box under the keys.
    await waitFor(() =>
      expect(search.closest('[role="dialog"]')?.contains(document.activeElement)).toBe(true),
    );
    await userEvent.type(search, "lidl");
    await waitFor(() => expect(search).toHaveValue("lidl"));
    await waitFor(() => expect(args.onFiltersChange).toHaveBeenLastCalledWith({ search: "lidl" }), {
      timeout: 3000,
    });
    await waitFor(() => expect(modal.queryByText("REWE")).toBeNull());

    await userEvent.click(modal.getByRole("button", { name: "Close" }));

    await expect(args.onFiltersChange).toHaveBeenLastCalledWith({});
    await waitFor(() => expect(modal.queryByText("Lidl")).toBeNull(), { timeout: 3000 });

    await userEvent.click(canvas.getByRole("button", { name: "Open" }));

    await waitFor(() => expect(modal.getByText("REWE")).toBeVisible(), { timeout: 3000 });
    await expect(modal.getByRole("searchbox", { name: "Search" })).toHaveValue("");
    await expect(args.onFiltersChange).toHaveBeenCalledTimes(2);

    // A search typed shortly before the close is dropped: its turn comes while the modal fades
    // out, after the app was told to drop the filters.
    await userEvent.type(modal.getByRole("searchbox", { name: "Search" }), "ikea");
    await new Promise(resolve => setTimeout(resolve, 250));
    await userEvent.click(modal.getByRole("button", { name: "Close" }));
    await new Promise(resolve => setTimeout(resolve, 600));

    // Whenever the search's turn came, the app ends without filters.
    await expect(args.onFiltersChange).toHaveBeenLastCalledWith({});

    await userEvent.click(canvas.getByRole("button", { name: "Open" }));

    await waitFor(() => expect(modal.getByText("REWE")).toBeVisible(), { timeout: 3000 });
    await expect(modal.getByRole("searchbox", { name: "Search" })).toHaveValue("");
  },
};

const PagedWithFilters = () => {
  const [count, setCount] = useState(1);
  const onEndReached = useCallback(() => setCount(value => Math.min(value + 1, pages.length)), []);

  return render({
    rows: pages.slice(0, count).flat(),
    selected: [],
    hasMore: count < pages.length,
    onEndReached,
    onFiltersChange: noop,
  });
};

// The picker stopped after three pages without a row. A filter change brings another list: it
// asks for pages again on its own.
export const FiltersRestartPaging: Story = {
  parameters: { a11y: { test: "off" } },
  render: () => <PagedWithFilters />,
  play: async ({ userEvent }) => {
    const modal = within(document.body);

    await modal.findByRole("button", { name: "Load more transactions" });
    await userEvent.click(modal.getByRole("button", { name: "Amount" }));
    await userEvent.type(await modal.findByRole("textbox", { name: "Amount" }), "12{Enter}");

    await waitFor(() => expect(modal.getByText("REWE")).toBeVisible());
    await expect(modal.queryByRole("button", { name: "Load more transactions" })).toBeNull();
  },
};

export const SortRestartsPaging: Story = {
  parameters: { a11y: { test: "off" } },
  render: () => <PagedWithFilters />,
  play: async ({ userEvent }) => {
    const modal = within(document.body);

    await modal.findByRole("button", { name: "Load more transactions" });
    await userEvent.click(modal.getByRole("columnheader", { name: "Date" }));

    await waitFor(() => expect(modal.getByText("REWE")).toBeVisible());
    await expect(modal.queryByRole("button", { name: "Load more transactions" })).toBeNull();
  },
};
