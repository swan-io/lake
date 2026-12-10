import { match } from "ts-pattern";
import type { FraudReportEvent } from "../../hooks/useFraudReportFlow";

export type FraudReportAnalyticsEvent = {
  name: `fraudReport.${string}`;
  properties: Record<string, string>;
};

// Each property is picked by hand so that no personal data reaches the analytics tool: a new
// event type fails to compile here until someone decides what it sends
export const toFraudReportAnalyticsEvent = (event: FraudReportEvent): FraudReportAnalyticsEvent =>
  match(event)
    .returnType<FraudReportAnalyticsEvent>()
    .with({ type: "Started" }, () => ({ name: "fraudReport.started", properties: {} }))
    .with({ type: "StepDone" }, ({ step }) => ({
      name: "fraudReport.stepDone",
      properties: { step },
    }))
    .with({ type: "Submitted" }, ({ rail }) => ({
      name: "fraudReport.submitted",
      properties: { rail },
    }))
    .with({ type: "Rejected" }, ({ rejection }) => ({
      name: "fraudReport.rejected",
      properties: { rejection },
    }))
    .exhaustive();
