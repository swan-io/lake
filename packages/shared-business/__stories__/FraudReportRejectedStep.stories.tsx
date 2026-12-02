import { Meta, StoryObj } from "@storybook/react";
import { WithCurrentColor } from "@swan-io/lake/src/components/WithCurrentColor";
import { noop } from "@swan-io/lake/src/utils/function";
import { ComponentProps } from "react";
import { StyleSheet } from "react-native";
import { expect, fn } from "storybook/test";
import { FraudReportLayout } from "../src/components/FraudReport/FraudReportLayout";
import { RejectedStep } from "../src/components/FraudReport/RejectedStep";
import { StoryBlock, StoryPart } from "./_StoriesComponents";

export default {
  title: "Fraud report/FraudReportRejectedStep",
  component: RejectedStep,
} as Meta<typeof RejectedStep>;

const styles = StyleSheet.create({
  mobile: {
    maxWidth: 390,
  },
});

type Props = ComponentProps<typeof RejectedStep>;

const Step = ({ loading, onRetry = noop }: Partial<Props>) => (
  <FraudReportLayout activeStep="Rejected" detailsSteps={["Card"]}>
    <RejectedStep loading={loading} onRetry={onRetry} />
  </FraudReportLayout>
);

export const States = () => (
  <WithCurrentColor variant="live">
    <StoryBlock
      title="Rejected step"
      description={["What the user sees when the report couldn't be sent"]}
    >
      <StoryPart title="Desktop">
        <Step />
      </StoryPart>

      <StoryPart title="Sending again">
        <Step loading={true} />
      </StoryPart>

      <StoryPart title="Mobile" style={styles.mobile}>
        <Step />
      </StoryPart>
    </StoryBlock>
  </WithCurrentColor>
);

const render = (args: Props) => (
  <WithCurrentColor variant="live">
    <Step {...args} />
  </WithCurrentColor>
);

export const TryAgain: StoryObj<typeof RejectedStep> = {
  args: { onRetry: fn() },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Try again" }));
    await expect(args.onRetry).toHaveBeenCalledTimes(1);
  },
};

export const SendingAgain: StoryObj<typeof RejectedStep> = {
  args: { loading: true, onRetry: fn() },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: "Try again" });

    await expect(button).toHaveAttribute("aria-busy", "true");
    await userEvent.click(button);
    await expect(args.onRetry).not.toHaveBeenCalled();
  },
};
