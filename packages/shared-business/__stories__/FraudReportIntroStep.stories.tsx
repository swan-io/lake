import { Meta, StoryObj } from "@storybook/react";
import { WithCurrentColor } from "@swan-io/lake/src/components/WithCurrentColor";
import { noop } from "@swan-io/lake/src/utils/function";
import { StyleSheet } from "react-native";
import { expect, fn } from "storybook/test";
import { IntroStep } from "../src/components/FraudReport/IntroStep";
import { DRAFT_LIFETIME_DAYS } from "../src/utils/fraudReport/resume";
import { MAX_TRANSACTIONS } from "../src/utils/fraudReport/transactions";
import { StoryBlock, StoryPart } from "./_StoriesComponents";

export default {
  title: "Fraud report/FraudReportIntroStep",
  component: IntroStep,
} as Meta<typeof IntroStep>;

const styles = StyleSheet.create({
  mobile: {
    maxWidth: 390,
  },
});

export const States = () => (
  <WithCurrentColor variant="live">
    <StoryBlock title="Intro step" description={["What the user reads before starting a report"]}>
      <StoryPart title="Desktop">
        <IntroStep onStart={noop} onCancel={noop} />
      </StoryPart>

      <StoryPart title="Mobile" style={styles.mobile}>
        <IntroStep onStart={noop} onCancel={noop} />
      </StoryPart>
    </StoryBlock>
  </WithCurrentColor>
);

export const Start: StoryObj<typeof IntroStep> = {
  args: { onStart: fn(), onCancel: fn() },
  // States runs the a11y checks on the same screen
  parameters: { a11y: { test: "off" } },
  render: args => (
    <WithCurrentColor variant="live">
      <IntroStep {...args} />
    </WithCurrentColor>
  ),
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole("heading", { level: 1, name: "Report fraud" })).toBeVisible();
    await expect(canvas.getByText(`${MAX_TRANSACTIONS} transactions`)).toBeVisible();
    await expect(canvas.getByText(`${DRAFT_LIFETIME_DAYS} days`)).toBeVisible();

    await userEvent.click(canvas.getByRole("button", { name: "Start" }));
    await expect(args.onStart).toHaveBeenCalledTimes(1);
    await expect(args.onCancel).not.toHaveBeenCalled();
  },
};

export const Cancel: StoryObj<typeof IntroStep> = {
  ...Start,
  play: async ({ args, canvas, userEvent }) => {
    const [cancel, start] = canvas.getAllByRole("button");
    await expect(cancel).toHaveAccessibleName("Cancel");
    await expect(start).toHaveAccessibleName("Start");

    await userEvent.click(canvas.getByRole("button", { name: "Cancel" }));
    await expect(args.onCancel).toHaveBeenCalledTimes(1);
    await expect(args.onStart).not.toHaveBeenCalled();
  },
};
