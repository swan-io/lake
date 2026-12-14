import { Meta, StoryObj } from "@storybook/react";
import { WithCurrentColor } from "@swan-io/lake/src/components/WithCurrentColor";
import { noop } from "@swan-io/lake/src/utils/function";
import { ComponentProps } from "react";
import { StyleSheet, View } from "react-native";
import { expect, fn, waitFor, within } from "storybook/test";
import { CardDetailsStep } from "../src/components/FraudReport/CardDetailsStep";
import { FraudReportLayout } from "../src/components/FraudReport/FraudReportLayout";
import { StoryBlock, StoryPart } from "./_StoriesComponents";

export default {
  title: "Fraud report/FraudReportCardDetailsStep",
  component: CardDetailsStep,
} as Meta<typeof CardDetailsStep>;

const styles = StyleSheet.create({
  mobile: {
    maxWidth: 390,
  },
});

type Props = ComponentProps<typeof CardDetailsStep>;

const answers: Props["values"] = {
  isLostOrStolen: true,
  lostOrStolenNoticedAt: "2026-10-21",
  hasContactedMerchant: true,
  hasFiledPoliceComplaint: true,
};

const Step = ({
  values = {},
  hasTransfers,
  loading,
  onNext = noop,
  onPrevious = noop,
}: Partial<Props>) => (
  <FraudReportLayout activeStep="Card" detailsSteps={["Card"]}>
    <CardDetailsStep
      values={values}
      hasTransfers={hasTransfers}
      loading={loading}
      onNext={onNext}
      onPrevious={onPrevious}
    />
  </FraudReportLayout>
);

export const States: StoryObj<typeof CardDetailsStep> = {
  render: () => (
    <WithCurrentColor variant="live">
      <StoryBlock title="Card details step" description={["Card status and actions taken"]}>
        <StoryPart title="Date in the future">
          <View testID="dateInFuture">
            <Step values={{ ...answers, lostOrStolenNoticedAt: "2999-01-01" }} />
          </View>
        </StoryPart>

        <StoryPart title="No answer yet">
          <Step />
        </StoryPart>

        <StoryPart title="Lost or stolen">
          <Step values={answers} />
        </StoryPart>

        <StoryPart title="Not lost or stolen">
          <Step values={{ isLostOrStolen: false }} />
        </StoryPart>

        <StoryPart title="Saving">
          <Step values={answers} loading={true} />
        </StoryPart>

        <StoryPart title="No answer yet, mobile" style={styles.mobile}>
          <Step />
        </StoryPart>

        <StoryPart title="Lost or stolen, mobile" style={styles.mobile}>
          <Step values={answers} />
        </StoryPart>
      </StoryBlock>
    </WithCurrentColor>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      within(canvas.getByTestId("dateInFuture")).getByRole("button", { name: "Continue" }),
    );

    await canvas.findByText("Enter a date that's today or earlier.");
  },
};

const render = (args: Props) => (
  <WithCurrentColor variant="live">
    <Step {...args} />
  </WithCurrentColor>
);

export const LostOrStolen: StoryObj<typeof CardDetailsStep> = {
  args: { values: {}, onNext: fn(), onPrevious: fn() },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.queryByText("When did you first notice a card was missing?")).toBeNull();

    await userEvent.click(canvas.getByText("Yes"));

    await expect(
      await canvas.findByText("When did you first notice a card was missing?"),
    ).toBeVisible();

    await userEvent.click(canvas.getByText("No"));

    await waitFor(() =>
      expect(canvas.queryByText("When did you first notice a card was missing?")).toBeNull(),
    );
  },
};

export const BlockCardsReminder: StoryObj<typeof CardDetailsStep> = {
  args: { values: {}, onNext: fn(), onPrevious: fn() },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ canvas, userEvent }) => {
    const title = canvas.getByText("Confirm the status of your cards");
    const reminder = canvas.getByText("If you haven't already, block the cards now.");
    const question = canvas.getByText("Were any of your cards lost or stolen?");

    const link = canvas.getByRole("link", { name: "How to block your card" });

    await expect(reminder).toBeVisible();
    await expect(link).toHaveAttribute(
      "href",
      "https://support.swan.io/hc/en-150/articles/18538920070045",
    );
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(reminder).toContainElement(link);
    await expect(title.compareDocumentPosition(reminder)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
    await expect(reminder.compareDocumentPosition(question)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);

    await userEvent.click(canvas.getByText("Yes"));
    await expect(canvas.getByText("If you haven't already, block the cards now.")).toBeVisible();

    await userEvent.click(canvas.getByText("No"));
    await expect(canvas.getByText("If you haven't already, block the cards now.")).toBeVisible();
  },
};

export const NotLostOrStolenByDefault: StoryObj<typeof CardDetailsStep> = {
  args: { values: {}, onNext: fn(), onPrevious: fn() },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.queryByText("When did you first notice a card was missing?")).toBeNull();

    await userEvent.click(canvas.getByRole("button", { name: "Continue" }));

    await waitFor(() => expect(args.onNext).toHaveBeenCalledTimes(1));
    await expect(args.onNext).toHaveBeenCalledWith({
      isLostOrStolen: false,
      lostOrStolenNoticedAt: undefined,
      hasContactedMerchant: undefined,
      hasFiledPoliceComplaint: undefined,
    });
  },
};

export const TickAndUntick: StoryObj<typeof CardDetailsStep> = {
  args: { values: {}, onNext: fn(), onPrevious: fn() },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, canvas, userEvent }) => {
    const list = within(document.body);

    await userEvent.click(canvas.getByRole("button", { name: /Select all that apply/ }));
    await expect(await list.findByRole("listbox")).toBeVisible();
    await expect(list.queryByRole("searchbox")).toBeNull();

    await userEvent.click(list.getByRole("option", { name: "Merchant" }));

    await expect(await list.findByRole("option", { name: "Merchant" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await expect(
      list.getByRole("option", { name: "Police — I have reported the fraud" }),
    ).toHaveAttribute("aria-selected", "false");

    await userEvent.click(list.getByRole("option", { name: "Merchant" }));

    await expect(await list.findByRole("option", { name: "Merchant" })).toHaveAttribute(
      "aria-selected",
      "false",
    );

    await userEvent.keyboard("{Escape}");
    await userEvent.click(canvas.getByRole("button", { name: "Continue" }));

    await waitFor(() => expect(args.onNext).toHaveBeenCalledTimes(1));
    await expect(args.onNext).toHaveBeenCalledWith(
      expect.objectContaining({ hasContactedMerchant: undefined }),
    );
  },
};

export const WithTransfers: StoryObj<typeof CardDetailsStep> = {
  args: { values: {}, hasTransfers: true, onNext: fn(), onPrevious: fn() },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, canvas, userEvent }) => {
    const list = within(document.body);

    await userEvent.click(canvas.getByRole("button", { name: /Select all that apply/ }));
    const options = await list.findAllByRole("option");
    await expect(options.map(option => option.textContent)).toEqual([
      "Merchant",
      "Bank or recipient",
      "Police — I have reported the fraud",
    ]);

    await userEvent.click(list.getByRole("option", { name: "Bank or recipient" }));
    await userEvent.keyboard("{Escape}");
    await userEvent.click(canvas.getByRole("button", { name: "Continue" }));

    await waitFor(() => expect(args.onNext).toHaveBeenCalledTimes(1));
    await expect(args.onNext).toHaveBeenCalledWith(
      expect.objectContaining({ hasContactedBankOrBeneficiary: true }),
    );
  },
};

export const DateInFuture: StoryObj<typeof CardDetailsStep> = {
  args: {
    values: { isLostOrStolen: true, lostOrStolenNoticedAt: "2999-01-01" },
    onNext: fn(),
    onPrevious: fn(),
  },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Continue" }));

    await expect(await canvas.findByText("Enter a date that's today or earlier.")).toBeVisible();
    await expect(args.onNext).not.toHaveBeenCalled();
  },
};

export const InvalidDate: StoryObj<typeof CardDetailsStep> = {
  args: { values: { isLostOrStolen: true }, onNext: fn(), onPrevious: fn() },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.type(canvas.getByPlaceholderText("DD/MM/YYYY"), "31022026");
    await userEvent.click(canvas.getByRole("button", { name: "Continue" }));

    await expect(await canvas.findByText("Enter a valid date.")).toBeVisible();
    await expect(args.onNext).not.toHaveBeenCalled();
  },
};

export const IncompleteDate: StoryObj<typeof CardDetailsStep> = {
  args: { values: { isLostOrStolen: true }, onNext: fn(), onPrevious: fn() },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.type(canvas.getByPlaceholderText("DD/MM/YYYY"), "2110");
    await userEvent.click(canvas.getByRole("button", { name: "Continue" }));

    await expect(await canvas.findByText("Enter the day, month, and year.")).toBeVisible();
    await expect(args.onNext).not.toHaveBeenCalled();
  },
};

export const Answer: StoryObj<typeof CardDetailsStep> = {
  args: { values: {}, onNext: fn(), onPrevious: fn() },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Yes"));
    await userEvent.type(await canvas.findByPlaceholderText("DD/MM/YYYY"), "21102026");

    const actions = canvas.getByRole("button", { name: /Select all that apply/ });
    await userEvent.click(actions);
    await userEvent.click(await within(document.body).findByText("Merchant"));
    await userEvent.click(actions);
    await userEvent.click(
      await within(document.body).findByText("Police — I have reported the fraud"),
    );

    await userEvent.click(canvas.getByRole("button", { name: "Continue" }));

    await waitFor(() => expect(args.onNext).toHaveBeenCalledTimes(1));
    await expect(args.onNext).toHaveBeenCalledWith({
      isLostOrStolen: true,
      lostOrStolenNoticedAt: "2026-10-21",
      hasContactedMerchant: true,
      hasFiledPoliceComplaint: true,
    });
  },
};

export const NotLostOrStolen: StoryObj<typeof CardDetailsStep> = {
  args: {
    values: { ...answers, lostOrStolenNoticedAt: "2999-01-01" },
    onNext: fn(),
    onPrevious: fn(),
  },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("No"));
    await userEvent.click(canvas.getByRole("button", { name: "Continue" }));

    await waitFor(() => expect(args.onNext).toHaveBeenCalledTimes(1));
    await expect(args.onNext).toHaveBeenCalledWith({
      isLostOrStolen: false,
      lostOrStolenNoticedAt: undefined,
      hasContactedMerchant: true,
      hasFiledPoliceComplaint: true,
    });
  },
};

export const ClearedSavedDate: StoryObj<typeof CardDetailsStep> = {
  args: { values: answers, onNext: fn(), onPrevious: fn() },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.clear(canvas.getByPlaceholderText("DD/MM/YYYY"));
    await userEvent.click(canvas.getByRole("button", { name: "Continue" }));

    await waitFor(() => expect(args.onNext).toHaveBeenCalledTimes(1));
    await expect(args.onNext).toHaveBeenCalledWith({
      ...answers,
      lostOrStolenNoticedAt: undefined,
    });
  },
};

export const RemoveAction: StoryObj<typeof CardDetailsStep> = {
  args: { values: answers, onNext: fn(), onPrevious: fn() },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Remove Merchant" }));
    await userEvent.click(canvas.getByRole("button", { name: "Continue" }));

    await waitFor(() => expect(args.onNext).toHaveBeenCalledTimes(1));
    await expect(args.onNext).toHaveBeenCalledWith({
      ...answers,
      hasContactedMerchant: undefined,
    });
  },
};

export const Previous: StoryObj<typeof CardDetailsStep> = {
  args: { values: {}, onNext: fn(), onPrevious: fn() },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Previous" }));

    await expect(args.onPrevious).toHaveBeenCalledTimes(1);
    await expect(args.onNext).not.toHaveBeenCalled();
  },
};
