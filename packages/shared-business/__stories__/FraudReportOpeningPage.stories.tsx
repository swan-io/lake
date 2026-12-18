import { Meta } from "@storybook/react";
import { WithCurrentColor } from "@swan-io/lake/src/components/WithCurrentColor";
import { noop } from "@swan-io/lake/src/utils/function";
import { StyleSheet } from "react-native";
import { OpeningPage } from "../src/components/FraudReport/OpeningPage";
import { StoryBlock, StoryPart } from "./_StoriesComponents";

export default {
  title: "Fraud report/FraudReportOpeningPage",
  component: OpeningPage,
} as Meta<typeof OpeningPage>;

const styles = StyleSheet.create({
  mobile: {
    maxWidth: 390,
  },
});

export const States = () => (
  <WithCurrentColor variant="live">
    <StoryBlock
      title="Opening page"
      description={["What a saved link shows until its report opens, or when it can't"]}
    >
      <StoryPart title="Reading the case">
        <OpeningPage failure={undefined} onRetry={noop} onStartNew={noop} />
      </StoryPart>

      <StoryPart title="Load error">
        <OpeningPage failure="LoadFailed" onRetry={noop} onStartNew={noop} />
      </StoryPart>

      <StoryPart title="Expired">
        <OpeningPage failure="Expired" onRetry={noop} onStartNew={noop} />
      </StoryPart>

      <StoryPart title="Canceled">
        <OpeningPage failure="Canceled" onRetry={noop} onStartNew={noop} />
      </StoryPart>

      <StoryPart title="Already submitted">
        <OpeningPage failure="Submitted" onRetry={noop} onStartNew={noop} />
      </StoryPart>

      <StoryPart title="Not found">
        <OpeningPage failure="NotFound" onRetry={noop} onStartNew={noop} />
      </StoryPart>

      <StoryPart title="Expired, mobile" style={styles.mobile}>
        <OpeningPage failure="Expired" onRetry={noop} onStartNew={noop} />
      </StoryPart>
    </StoryBlock>
  </WithCurrentColor>
);
