import { Meta } from "@storybook/react";
import { WithCurrentColor } from "@swan-io/lake/src/components/WithCurrentColor";
import { StyleSheet } from "react-native";
import { FraudReportLayout } from "../src/components/FraudReport/FraudReportLayout";
import { SubmittedStep } from "../src/components/FraudReport/SubmittedStep";
import { StoryBlock, StoryPart } from "./_StoriesComponents";

export default {
  title: "Fraud report/FraudReportSubmittedStep",
  component: SubmittedStep,
} as Meta<typeof SubmittedStep>;

const styles = StyleSheet.create({
  mobile: {
    maxWidth: 390,
  },
});

const Step = () => (
  <FraudReportLayout activeStep="Submitted" detailsSteps={["Card"]}>
    <SubmittedStep />
  </FraudReportLayout>
);

export const States = () => (
  <WithCurrentColor variant="live">
    <StoryBlock title="Submitted step" description={["What the user sees once the report is sent"]}>
      <StoryPart title="Desktop">
        <Step />
      </StoryPart>

      <StoryPart title="Mobile" style={styles.mobile}>
        <Step />
      </StoryPart>
    </StoryBlock>
  </WithCurrentColor>
);
