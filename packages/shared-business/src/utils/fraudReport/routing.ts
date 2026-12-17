import { Option } from "@bloodyowl/boxed";
import type { FraudReportFlowStep } from "./stepper";

// The step's segment in the app's URL (`…/fraud-report/<segment>`). The intro has none
const urlSteps: Record<Exclude<FraudReportFlowStep, "Intro">, string> = {
  Victim: "victim",
  Transactions: "transactions",
  Incident: "incident",
  Fraudster: "fraudster",
  Card: "card",
  Transfer: "transfer",
  Documents: "documents",
  Review: "review",
  Submitted: "submitted",
  Rejected: "rejected",
};

export const getFraudReportUrlStep = (step: FraudReportFlowStep): string | undefined =>
  step === "Intro" ? undefined : urlSteps[step];

export const parseFraudReportUrlStep = (urlStep: string | undefined) =>
  urlStep == null
    ? Option.Some<FraudReportFlowStep>("Intro")
    : Option.fromUndefined<FraudReportFlowStep>(
        (Object.keys(urlSteps) as (keyof typeof urlSteps)[]).find(
          step => urlSteps[step] === urlStep,
        ),
      );

// The case ID and the step segment of the path after `…/fraud-report/`: `<case ID>/<segment>`,
// or a lone segment, which is a step's when it names one and a case ID otherwise
export const parseFraudReportUrlPath = (
  segments: readonly string[],
): { disputeCaseId: string | undefined; urlStep: string | undefined } => {
  const [first, second] = segments;
  return second != null || parseFraudReportUrlStep(first).isNone()
    ? { disputeCaseId: first, urlStep: second }
    : { disputeCaseId: undefined, urlStep: first };
};
