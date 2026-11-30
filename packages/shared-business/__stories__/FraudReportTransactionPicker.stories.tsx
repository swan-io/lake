import { Meta, StoryObj } from "@storybook/react";
import { LakeButton } from "@swan-io/lake/src/components/LakeButton";
import { WithCurrentColor } from "@swan-io/lake/src/components/WithCurrentColor";
import { noop } from "@swan-io/lake/src/utils/function";
import { ComponentProps, useCallback, useState } from "react";
import { StyleSheet } from "react-native";
import { expect, fn, waitFor, within } from "storybook/test";
import { FraudReportLayout } from "../src/components/FraudReport/FraudReportLayout";
import { TransactionPicker } from "../src/components/FraudReport/TransactionPicker";
import { TransactionsStep } from "../src/components/FraudReport/TransactionsStep";
import { createFakeTransaction } from "../src/utils/fraudReport/fakeApi";
import { FraudReportPickerRow } from "../src/utils/fraudReport/picker";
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
): FraudReportPickerRow => ({
  transaction: createFakeTransaction(id, type, {
    counterparty,
    executionDate,
    amount: { value, currency: "EUR" },
  }),
  cardAccountMembershipId,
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

const rows = [rewe, edeka, lidl, ikea, carrefour, auchan, decathlon, primark, asos, tesco];
const selected = [rewe.transaction, edeka.transaction];

const render = ({
  rows: storyRows = rows,
  selected: storySelected = selected,
  victimAccountMembershipId = VICTIM,
  visible = true,
  onConfirm = noop,
  onClose = noop,
  ...props
}: Partial<Props>) => (
  <WithCurrentColor variant="live">
    <TransactionPicker
      {...props}
      visible={visible}
      rows={storyRows}
      selected={storySelected}
      victimAccountMembershipId={victimAccountMembershipId}
      onConfirm={onConfirm}
      onClose={onClose}
    />
  </WithCurrentColor>
);

type Story = StoryObj<typeof TransactionPicker>;

const getRowCheckbox = (name: string) => within(document.body).getByRole("checkbox", { name });

export const Default: Story = {
  args: { onConfirm: fn(), onClose: fn() },
  render,
  play: async () => {
    const modal = within(document.body);

    await waitFor(() => expect(modal.getByText("Select transactions")).toBeVisible());
    await expect(modal.getByText("Select up to 100 transactions for this report.")).toBeVisible();
    await expect(modal.getByRole("checkbox", { name: "Select all transactions" })).toHaveAttribute(
      "aria-checked",
      "mixed",
    );
  },
};

export const Mobile: Story = {
  args: { onConfirm: fn(), onClose: fn() },
  globals: { viewport: { value: "mobile1", isRotated: false } },
  render,
  play: async ({ args, userEvent }) => {
    const modal = within(document.body);

    await waitFor(() => expect(modal.getByText("REWE")).toBeVisible());
    await expect(modal.queryByRole("checkbox", { name: "Select all transactions" })).toBeNull();

    await userEvent.click(getRowCheckbox("Select Lidl, €9,434.69, 03/11/2026"));
    await userEvent.click(modal.getByRole("button", { name: "Confirm selection" }));

    await expect(args.onConfirm).toHaveBeenCalledWith([...selected, lidl.transaction]);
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

    await expect(modal.getByText("No transactions found yet")).toBeVisible();
    await expect(modal.queryByText("REWE")).toBeNull();

    await userEvent.click(loadMore);

    await waitFor(() => expect(modal.getByText("REWE")).toBeVisible());
    await expect(modal.queryByText("No transactions found yet")).toBeNull();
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
    const lidlCheckbox = getRowCheckbox("Select Lidl, €9,434.69, 03/11/2026");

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
    const selectAll = modal.getByRole("checkbox", { name: "Select all transactions" });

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

    await userEvent.click(modal.getByRole("button", { name: "Confirm selection" }));

    await expect(args.onConfirm).toHaveBeenLastCalledWith([]);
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
  args: { onConfirm: fn(), onClose: fn() },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, userEvent }) => {
    const modal = within(document.body);

    await userEvent.click(getRowCheckbox("Select Lidl, €9,434.69, 03/11/2026"));
    await userEvent.click(modal.getByRole("button", { name: "Close" }));

    await expect(args.onClose).toHaveBeenCalledTimes(1);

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
          <TransactionPicker {...props} rows={rows} victimAccountMembershipId={VICTIM} />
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
