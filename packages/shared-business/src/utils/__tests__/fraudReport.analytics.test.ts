import { describe, expect, it } from "vitest";
import { toFraudReportAnalyticsEvent } from "../fraudReport/analytics";

describe("toFraudReportAnalyticsEvent", () => {
  it("names a report start", () => {
    expect(toFraudReportAnalyticsEvent({ type: "Started" })).toEqual({
      name: "fraud_report:report_start",
      properties: {},
    });
  });

  it("sends the step a user moves on from", () => {
    expect(toFraudReportAnalyticsEvent({ type: "StepDone", step: "Victim" })).toEqual({
      name: "fraud_report:step_complete",
      properties: { step: "Victim" },
    });
  });

  it("sends the rail of a submitted report", () => {
    expect(toFraudReportAnalyticsEvent({ type: "Submitted", rail: "Mixed" })).toEqual({
      name: "fraud_report:report_submit",
      properties: { rail: "Mixed" },
    });
  });

  it("sends the type of a rejection", () => {
    expect(
      toFraudReportAnalyticsEvent({
        type: "Rejected",
        rejection: "DisputeCaseTransactionsLimitExceededRejection",
      }),
    ).toEqual({
      name: "fraud_report:report_fail",
      properties: { rejection: "DisputeCaseTransactionsLimitExceededRejection" },
    });
  });

  it("sends nothing but the listed properties, even when the event carries more", () => {
    // An event with fields Lake might add later, such as the victim or a transaction
    const event = {
      type: "StepDone",
      step: "Transactions",
      victimAccountMembershipId: "membership-grace",
      transactionIds: ["transaction-1"],
    } as const;

    expect(toFraudReportAnalyticsEvent(event).properties).toEqual({ step: "Transactions" });
  });
});
