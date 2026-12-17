import { Option } from "@bloodyowl/boxed";
import { describe, expect, test } from "vitest";
import { getFraudReportUrlStep, parseFraudReportUrlStep } from "../fraudReport/routing";
import type { FraudReportFlowStep } from "../fraudReport/stepper";

const cases: { step: FraudReportFlowStep; urlStep: string | undefined }[] = [
  { step: "Intro", urlStep: undefined },
  { step: "Victim", urlStep: "victim" },
  { step: "Transactions", urlStep: "transactions" },
  { step: "Incident", urlStep: "incident" },
  { step: "Fraudster", urlStep: "fraudster" },
  { step: "Card", urlStep: "card" },
  { step: "Transfer", urlStep: "transfer" },
  { step: "Documents", urlStep: "documents" },
  { step: "Review", urlStep: "review" },
  { step: "Submitted", urlStep: "submitted" },
  { step: "Rejected", urlStep: "rejected" },
];

describe("getFraudReportUrlStep", () => {
  test.each(cases)("puts $step in the URL as $urlStep", ({ step, urlStep }) => {
    expect(getFraudReportUrlStep(step)).toBe(urlStep);
  });
});

describe("parseFraudReportUrlStep", () => {
  test.each(cases)("reads $urlStep as $step", ({ step, urlStep }) => {
    expect(parseFraudReportUrlStep(urlStep)).toEqual(Option.Some(step));
  });

  test.each(["", "Victim", "details", "intro", "unknown"])("reads no step from %j", urlStep => {
    expect(parseFraudReportUrlStep(urlStep)).toEqual(Option.None());
  });
});
