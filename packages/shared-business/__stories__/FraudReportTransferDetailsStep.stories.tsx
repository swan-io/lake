import { Meta, StoryObj } from "@storybook/react";
import { WithCurrentColor } from "@swan-io/lake/src/components/WithCurrentColor";
import { noop } from "@swan-io/lake/src/utils/function";
import { ComponentProps } from "react";
import { StyleSheet } from "react-native";
import { expect, fn, waitFor, within } from "storybook/test";
import { FraudReportLayout } from "../src/components/FraudReport/FraudReportLayout";
import { TransferDetailsStep } from "../src/components/FraudReport/TransferDetailsStep";
import { StoryBlock, StoryPart } from "./_StoriesComponents";

export default {
  title: "Fraud report/FraudReportTransferDetailsStep",
  component: TransferDetailsStep,
} as Meta<typeof TransferDetailsStep>;

const styles = StyleSheet.create({
  mobile: {
    maxWidth: 390,
  },
});

type Props = ComponentProps<typeof TransferDetailsStep>;

const answers: Props["values"] = {
  hasContactedBankOrBeneficiary: true,
  hasFiledPoliceComplaint: true,
};

const Step = ({ values = {}, loading, onNext = noop, onPrevious = noop }: Partial<Props>) => (
  <FraudReportLayout activeStep="Transfer" detailsSteps={["Transfer"]}>
    <TransferDetailsStep
      values={values}
      loading={loading}
      onNext={onNext}
      onPrevious={onPrevious}
    />
  </FraudReportLayout>
);

export const States: StoryObj<typeof TransferDetailsStep> = {
  render: () => (
    <WithCurrentColor variant="live">
      <StoryBlock title="Transfer details step" description={["Actions taken"]}>
        <StoryPart title="No answer yet">
          <Step />
        </StoryPart>

        <StoryPart title="Answered">
          <Step values={answers} />
        </StoryPart>

        <StoryPart title="Saving">
          <Step values={answers} loading={true} />
        </StoryPart>

        <StoryPart title="No answer yet, mobile" style={styles.mobile}>
          <Step />
        </StoryPart>

        <StoryPart title="Answered, mobile" style={styles.mobile}>
          <Step values={answers} />
        </StoryPart>
      </StoryBlock>
    </WithCurrentColor>
  ),
};

const render = (args: Props) => (
  <WithCurrentColor variant="live">
    <Step {...args} />
  </WithCurrentColor>
);

export const Answer: StoryObj<typeof TransferDetailsStep> = {
  args: { values: {}, onNext: fn(), onPrevious: fn() },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, canvas, userEvent }) => {
    const actions = canvas.getByRole("button", { name: /Select all that apply/ });
    await userEvent.click(actions);
    await userEvent.click(await within(document.body).findByText("Bank or recipient"));
    await userEvent.click(actions);
    await userEvent.click(
      await within(document.body).findByText("Police — I have reported the fraud"),
    );

    await userEvent.click(canvas.getByRole("button", { name: "Continue" }));

    await waitFor(() => expect(args.onNext).toHaveBeenCalledTimes(1));
    await expect(args.onNext).toHaveBeenCalledWith({
      hasContactedBankOrBeneficiary: true,
      hasFiledPoliceComplaint: true,
    });
  },
};

export const NoAnswer: StoryObj<typeof TransferDetailsStep> = {
  args: { values: {}, onNext: fn(), onPrevious: fn() },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Continue" }));

    await waitFor(() => expect(args.onNext).toHaveBeenCalledTimes(1));
    await expect(args.onNext).toHaveBeenCalledWith({
      hasContactedBankOrBeneficiary: undefined,
      hasFiledPoliceComplaint: undefined,
    });
  },
};

export const RemoveAction: StoryObj<typeof TransferDetailsStep> = {
  args: { values: answers, onNext: fn(), onPrevious: fn() },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByText("Bank or recipient")).toBeVisible();

    await userEvent.click(canvas.getByRole("button", { name: "Remove Bank or recipient" }));
    await userEvent.click(canvas.getByRole("button", { name: "Continue" }));

    await waitFor(() => expect(args.onNext).toHaveBeenCalledTimes(1));
    await expect(args.onNext).toHaveBeenCalledWith({
      hasContactedBankOrBeneficiary: undefined,
      hasFiledPoliceComplaint: true,
    });
  },
};

export const TickAndUntick: StoryObj<typeof TransferDetailsStep> = {
  args: { values: {}, onNext: fn(), onPrevious: fn() },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, canvas, userEvent }) => {
    const list = within(document.body);

    await userEvent.click(canvas.getByRole("button", { name: /Select all that apply/ }));
    await expect(await list.findByRole("listbox")).toBeVisible();
    await expect(list.queryByRole("searchbox")).toBeNull();

    await userEvent.click(list.getByRole("option", { name: "Bank or recipient" }));

    await expect(await list.findByRole("option", { name: "Bank or recipient" })).toHaveAttribute(
      "aria-selected",
      "true",
    );

    await userEvent.click(list.getByRole("option", { name: "Police — I have reported the fraud" }));
    await userEvent.click(list.getByRole("option", { name: "Bank or recipient" }));

    await expect(await list.findByRole("option", { name: "Bank or recipient" })).toHaveAttribute(
      "aria-selected",
      "false",
    );

    await userEvent.keyboard("{Escape}");
    await userEvent.click(canvas.getByRole("button", { name: "Continue" }));

    await waitFor(() => expect(args.onNext).toHaveBeenCalledTimes(1));
    await expect(args.onNext).toHaveBeenCalledWith({
      hasContactedBankOrBeneficiary: undefined,
      hasFiledPoliceComplaint: true,
    });
  },
};

export const Previous: StoryObj<typeof TransferDetailsStep> = {
  args: { values: {}, onNext: fn(), onPrevious: fn() },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Previous" }));

    await expect(args.onPrevious).toHaveBeenCalledTimes(1);
    await expect(args.onNext).not.toHaveBeenCalled();
  },
};
