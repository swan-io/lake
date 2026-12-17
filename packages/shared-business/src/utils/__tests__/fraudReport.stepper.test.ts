import { describe, expect, test } from "vitest";
import { getDetailsSteps, getFraudReportStepper } from "../fraudReport/stepper";

const getLabel = (step: string) => step.toUpperCase();

const card = { rail: "Card" } as const;
const transfer = { rail: "Transfer" } as const;

describe("getDetailsSteps", () => {
  test.each([
    { name: "nothing selected", transactions: [], reportedReason: undefined, steps: [] },
    { name: "a card", transactions: [card], reportedReason: "Unauthorized", steps: ["Card"] },
    {
      name: "a transfer",
      transactions: [transfer],
      reportedReason: "Unauthorized",
      steps: ["Transfer"],
    },
    {
      name: "a transfer, with a fraudster",
      transactions: [transfer],
      reportedReason: "Manipulated",
      steps: ["Fraudster", "Transfer"],
    },
    {
      name: "a transfer and a card",
      transactions: [transfer, card],
      reportedReason: "Unauthorized",
      steps: ["Card"],
    },
    {
      name: "a transfer and a card, with a fraudster",
      transactions: [transfer, card],
      reportedReason: "Manipulated",
      steps: ["Fraudster", "Card"],
    },
  ] as const)("goes through $steps for $name", ({ transactions, reportedReason, steps }) => {
    expect(getDetailsSteps({ transactions: [...transactions], reportedReason })).toEqual(steps);
  });
});

describe("getFraudReportStepper", () => {
  test("lists the six steps, with one bar per Details sub-step", () => {
    const stepper = getFraudReportStepper({
      activeStep: "Victim",
      detailsSteps: ["Card", "Transfer"],
      getLabel,
    });

    expect(stepper.steps).toEqual([
      { id: "Victim", label: "VICTIM" },
      { id: "Transactions", label: "TRANSACTIONS" },
      { id: "Incident", label: "INCIDENT" },
      {
        label: "DETAILS",
        children: [
          { id: "Card", label: "DETAILS" },
          { id: "Transfer", label: "DETAILS" },
        ],
      },
      { id: "Documents", label: "DOCUMENTS" },
      { id: "Submitted", label: "SUBMITTED" },
    ]);
  });

  test("draws Details as a single step when there is no sub-step", () => {
    const stepper = getFraudReportStepper({ activeStep: "Victim", detailsSteps: [], getLabel });

    expect(stepper.steps[3]).toEqual({ id: "Details", label: "DETAILS" });
  });

  test("orders the sub-steps for display and drops duplicates", () => {
    const stepper = getFraudReportStepper({
      activeStep: "Victim",
      detailsSteps: ["Card", "Fraudster", "Card"],
      getLabel,
    });

    expect(stepper.steps[3]).toEqual({
      label: "DETAILS",
      children: [
        { id: "Fraudster", label: "DETAILS" },
        { id: "Card", label: "DETAILS" },
      ],
    });
  });

  test("adds the active sub-step when the list misses it", () => {
    const stepper = getFraudReportStepper({
      activeStep: "Card",
      detailsSteps: ["Transfer", "Fraudster"],
      getLabel,
    });

    expect(stepper.steps[3]).toEqual({
      label: "DETAILS",
      children: [
        { id: "Fraudster", label: "DETAILS" },
        { id: "Card", label: "DETAILS" },
        { id: "Transfer", label: "DETAILS" },
      ],
    });
  });

  test.each([
    { activeStep: "Victim" },
    { activeStep: "Incident" },
    { activeStep: "Card" },
    { activeStep: "Transfer" },
    { activeStep: "Documents" },
    { activeStep: "Submitted" },
  ] as const)("makes $activeStep the active step", ({ activeStep }) => {
    const stepper = getFraudReportStepper({
      activeStep,
      detailsSteps: ["Card", "Transfer"],
      getLabel,
    });

    expect(stepper.activeStepId).toBe(activeStep);
  });

  test("gives each step its URL when asked, the Details sub-steps included", () => {
    const stepper = getFraudReportStepper({
      activeStep: "Documents",
      detailsSteps: ["Fraudster", "Card"],
      getLabel,
      getUrl: step => `/report/${step}`,
    });

    expect(stepper.steps).toEqual([
      { id: "Victim", label: "VICTIM", url: "/report/Victim" },
      { id: "Transactions", label: "TRANSACTIONS", url: "/report/Transactions" },
      { id: "Incident", label: "INCIDENT", url: "/report/Incident" },
      {
        label: "DETAILS",
        children: [
          { id: "Fraudster", label: "DETAILS", url: "/report/Fraudster" },
          { id: "Card", label: "DETAILS", url: "/report/Card" },
        ],
      },
      { id: "Documents", label: "DOCUMENTS", url: "/report/Documents" },
      { id: "Submitted", label: "SUBMITTED", url: "/report/Submitted" },
    ]);
  });

  test("gives no step a URL without getUrl", () => {
    const stepper = getFraudReportStepper({
      activeStep: "Documents",
      detailsSteps: ["Card"],
      getLabel,
    });

    expect(JSON.stringify(stepper.steps)).not.toContain("url");
  });

  test("gives no step a URL on the rejected step", () => {
    const stepper = getFraudReportStepper({
      activeStep: "Rejected",
      detailsSteps: ["Card"],
      getLabel,
      getUrl: step => `/report/${step}`,
    });

    expect(JSON.stringify(stepper.steps)).not.toContain("url");
  });

  test("shows the review step on the last step, without a step of its own", () => {
    const stepper = getFraudReportStepper({ activeStep: "Review", detailsSteps: [], getLabel });

    expect(stepper.activeStepId).toBe("Submitted");
    expect(stepper.steps).toEqual(
      getFraudReportStepper({ activeStep: "Documents", detailsSteps: [], getLabel }).steps,
    );
  });

  test("marks only the last step in error on the rejected step", () => {
    const stepper = getFraudReportStepper({
      activeStep: "Rejected",
      detailsSteps: ["Card"],
      getLabel,
    });

    expect(stepper.activeStepId).toBe("Submitted");
    expect(stepper.steps).toEqual([
      { id: "Victim", label: "VICTIM" },
      { id: "Transactions", label: "TRANSACTIONS" },
      { id: "Incident", label: "INCIDENT" },
      { label: "DETAILS", children: [{ id: "Card", label: "DETAILS" }] },
      { id: "Documents", label: "DOCUMENTS" },
      { id: "Submitted", label: "SUBMITTED", hasErrors: true },
    ]);
  });

  test("keeps the last step out of error on the submitted step", () => {
    const stepper = getFraudReportStepper({ activeStep: "Submitted", detailsSteps: [], getLabel });

    expect(stepper.steps[5]).toEqual({ id: "Submitted", label: "SUBMITTED" });
  });
});
