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
      .with("Transfer", () => caseRail === "TransferOnly" || caseRail === "Mixed")
      .with("Fraudster", () => reportedReason === "Manipulated")
      .exhaustive(),
  );
};

export const getFraudReportStepper = ({
  activeStep,
  detailsSteps,
  getLabel,
}: {
  activeStep: FraudReportLayoutActiveStep;
  detailsSteps: readonly FraudReportDetailsStep[];
  getLabel: (step: FraudReportStepperStep) => string;
}) => {
  const rejected = activeStep === "Rejected";

  const subSteps = fraudReportDetailsSteps.filter(
    step => step === activeStep || detailsSteps.includes(step),
  );

  return {
    steps: stepperSteps.map(
      (step): TopLevelStep =>
        step === "Details" && subSteps.length > 0
          ? { label: getLabel(step), children: subSteps.map(id => ({ id, label: getLabel(step) })) }
          : {
              id: step,
              label: getLabel(step),
              ...(rejected && step === "Submitted" && { hasErrors: true }),
            },
    ),
    activeStepId: rejected || activeStep === "Review" ? "Submitted" : activeStep,
  };
};
