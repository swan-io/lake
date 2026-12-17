import { Option, Result } from "@bloodyowl/boxed";
import { match } from "ts-pattern";
import { getReachedStep, getResumeStep } from "./resume";
import { FraudReportFlowStep, getFlowSteps } from "./stepper";
import type { FraudReportFormValues } from "./toInput";
import type { FraudReportCase } from "./types";

// Why a saved link doesn't reopen its report
export type FraudReportClosedCase = "Expired" | "Canceled" | "Submitted" | "NotFound";

export const getOpenedCase = (
  found: Option<FraudReportCase>,
  // The account the link was opened from
  accountId: string,
): Result<FraudReportCase, FraudReportClosedCase> =>
  found
    // A user who can read several accounts' cases opens only this account's
    .filter(item => item.accountId === accountId)
    .match({
      None: () => Result.Error("NotFound"),
      Some: item =>
        match(item.statusInfo.status)
          .returnType<Result<FraudReportCase, FraudReportClosedCase>>()
          .with("Draft", () => Result.Ok(item))
          .with("Expired", "Canceled", "Submitted", status => Result.Error(status))
          .exhaustive(),
    });

// The link's step, unless the saved answers don't reach it: then the first step left to answer
export const getOpenStep = (
  values: FraudReportFormValues,
  urlStep: Option<FraudReportFlowStep>,
): { step: FraudReportFlowStep; furthestStep: FraudReportFlowStep } => {
  const resumeStep = getResumeStep(values);
  const furthestStep = getReachedStep(resumeStep);
  const steps = getFlowSteps(values);
  const furthestIndex = steps.indexOf(furthestStep);

  const step = urlStep
    .filter(step => {
      const index = steps.indexOf(step);
      return step !== "Intro" && index !== -1 && index <= furthestIndex;
    })
    .getOr(resumeStep);

  return { step, furthestStep };
};
