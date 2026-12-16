import { match } from "ts-pattern";
import type { FraudReportEvent } from "../../hooks/useFraudReportFlow";

export type FraudReportAnalyticsEvent = {
  name: `fraud_report:${string}`;
  properties: Record<string, string>;
};

// Each property is picked by hand so that no personal data reaches the analytics tool: a new
// event type fails to compile here until someone decides what it sends
export const toFraudReportAnalyticsEvent = (event: FraudReportEvent): FraudReportAnalyticsEvent =>
  match(event)
    .returnType<FraudReportAnalyticsEvent>()
    .with({ type: "Started" }, () => ({ name: "fraud_report:report_start", properties: {} }))
    .with({ type: "StepDone" }, ({ step }) => ({
      name: "fraud_report:step_complete",
      properties: { step },
    }))
    .with({ type: "Submitted" }, ({ rail }) => ({
      name: "fraud_report:report_submit",
      properties: { rail },
    }))
    .with({ type: "Rejected" }, ({ rejection }) => ({
      name: "fraud_report:report_fail",
      properties: { rejection },
    }))
    .exhaustive();
