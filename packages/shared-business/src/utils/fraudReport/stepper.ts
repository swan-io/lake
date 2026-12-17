import { TopLevelStep } from "@swan-io/lake/src/components/LakeStepper";
import { match } from "ts-pattern";
import { getCaseRail } from "./rail";
import {
  FraudReason,
  FraudReportDetailsStep,
  FraudReportStep,
  FraudReportTransaction,
  fraudReportDetailsSteps,
  fraudReportSteps,
} from "./types";

export type FraudReportStepperStep = Exclude<FraudReportStep, "Intro" | "Review">;

export type FraudReportLayoutStep =
  | Exclude<FraudReportStep, "Intro" | "Details">
  | FraudReportDetailsStep;

export type FraudReportLayoutActiveStep = FraudReportLayoutStep | "Rejected";

export type FraudReportFlowStep = "Intro" | FraudReportLayoutActiveStep;

const stepperSteps = fraudReportSteps.filter(
  (step): step is FraudReportStepperStep => step !== "Intro" && step !== "Review",
);

export const getDetailsSteps = ({
  transactions,
  reportedReason,
}: {
  transactions: Pick<FraudReportTransaction, "rail">[];
  reportedReason?: FraudReason;
}) => {
  const caseRail = getCaseRail(transactions).toUndefined();

  return fraudReportDetailsSteps.filter(step =>
    match(step)
      .with("Card", () => caseRail === "CardOnly" || caseRail === "Mixed")
      .with("Transfer", () => caseRail === "TransferOnly")
      .with("Fraudster", () => reportedReason === "Manipulated")
      .exhaustive(),
  );
};

// Every step the report goes through, the intro and the submitted step included, in order
export const getFlowSteps = (values: Parameters<typeof getDetailsSteps>[0]) =>
  fraudReportSteps.flatMap((step): FraudReportFlowStep[] =>
    step === "Details" ? getDetailsSteps(values) : [step],
  );

export const getFraudReportStepper = ({
  activeStep,
  detailsSteps,
  getLabel,
  getUrl,
}: {
  activeStep: FraudReportLayoutActiveStep;
  detailsSteps: readonly FraudReportDetailsStep[];
  getLabel: (step: FraudReportStepperStep) => string;
  getUrl?: (step: FraudReportLayoutStep) => string;
}) => {
  const rejected = activeStep === "Rejected";
  // On the rejected step, a URL change leaves the report: its stepper has no links
  const withUrl = (step: FraudReportLayoutStep) =>
    getUrl == null || rejected ? {} : { url: getUrl(step) };

  const subSteps = fraudReportDetailsSteps.filter(
    step => step === activeStep || detailsSteps.includes(step),
  );

  return {
    steps: stepperSteps.map(
      (step): TopLevelStep =>
        step === "Details" && subSteps.length > 0
          ? {
              label: getLabel(step),
              children: subSteps.map(id => ({ id, label: getLabel(step), ...withUrl(id) })),
            }
          : {
              id: step,
              label: getLabel(step),
              ...(step !== "Details" && withUrl(step)),
              ...(rejected && step === "Submitted" && { hasErrors: true }),
            },
    ),
    activeStepId: rejected || activeStep === "Review" ? "Submitted" : activeStep,
  };
};
