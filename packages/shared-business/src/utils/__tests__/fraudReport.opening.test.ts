import { Option, Result } from "@bloodyowl/boxed";
import { describe, expect, test } from "vitest";
import { createFakeTransaction } from "../fraudReport/fakeApi";
import { getOpenedCase, getOpenStep } from "../fraudReport/opening";
import type { FraudReportFlowStep } from "../fraudReport/stepper";
import type { FraudReportFormValues } from "../fraudReport/toInput";
import type { DisputeCaseStatusInfo, FraudReportCase } from "../fraudReport/types";

const card = createFakeTransaction("card-1", "CardOutDebit");

const savedCase = (
  statusInfo: DisputeCaseStatusInfo = { status: "Draft", expiresAt: "2026-12-24T10:00:00.000Z" },
  accountId = "account-1",
): FraudReportCase => ({
  id: "case-1",
  accountId,
  statusInfo,
  transactions: [card],
  fraudDetails: null,
  fraudCardDetails: null,
  fraudTransferDetails: null,
  victimAccountMembershipId: null,
  hasVictim: false,
  externalReference: null,
  supportingDocumentCollection: { id: "collection-1", status: "WaitingForDocument" },
  createdAt: "2026-11-24T10:00:00.000Z",
  updatedAt: "2026-11-24T10:00:00.000Z",
});

describe("getOpenedCase", () => {
  test("opens a draft of the account", () => {
    const draft = savedCase();

    expect(getOpenedCase(Option.Some(draft), "account-1")).toEqual(Result.Ok(draft));
  });

  test.each<{ statusInfo: DisputeCaseStatusInfo; expected: string }>([
    {
      statusInfo: { status: "Expired", expiredAt: "2026-12-01T10:00:00.000Z" },
      expected: "Expired",
    },
    {
      statusInfo: { status: "Canceled", canceledAt: "2026-12-01T10:00:00.000Z" },
      expected: "Canceled",
    },
    {
      statusInfo: { status: "Submitted", submittedAt: "2026-12-01T10:00:00.000Z" },
      expected: "Submitted",
    },
  ])("closes a case that is $expected", ({ statusInfo, expected }) => {
    expect(getOpenedCase(Option.Some(savedCase(statusInfo)), "account-1")).toEqual(
      Result.Error(expected),
    );
  });

  test("reads a case that doesn't exist, or that the caller can't read, as not found", () => {
    expect(getOpenedCase(Option.None(), "account-1")).toEqual(Result.Error("NotFound"));
  });

  test("reads another account's case as not found, whatever its status", () => {
    expect(getOpenedCase(Option.Some(savedCase(undefined, "account-2")), "account-1")).toEqual(
      Result.Error("NotFound"),
    );
    expect(
      getOpenedCase(
        Option.Some(
          savedCase({ status: "Submitted", submittedAt: "2026-12-01T10:00:00.000Z" }, "account-2"),
        ),
        "account-1",
      ),
    ).toEqual(Result.Error("NotFound"));
  });
});

describe("getOpenStep", () => {
  // Answered up to the card sub-step, which the report goes through next
  const values: FraudReportFormValues = {
    transactions: [card],
    reportedReason: "Unauthorized",
    reportedTypology: "Other",
    description: "Payments I didn't make",
  };

  test.each<{ urlStep: FraudReportFlowStep; expected: FraudReportFlowStep }>([
    { urlStep: "Victim", expected: "Victim" },
    { urlStep: "Transactions", expected: "Transactions" },
    { urlStep: "Incident", expected: "Incident" },
    { urlStep: "Card", expected: "Card" },
  ])("opens the link's step, $urlStep, when the answers reach it", ({ urlStep, expected }) => {
    expect(getOpenStep(values, Option.Some(urlStep))).toEqual({
      step: expected,
      furthestStep: "Card",
    });
  });

  test("opens the review step once every answer is in, documents being optional", () => {
    const answered: FraudReportFormValues = { ...values, isLostOrStolen: false };

    expect(getOpenStep(answered, Option.Some("Review"))).toEqual({
      step: "Review",
      furthestStep: "Review",
    });
    expect(getOpenStep(answered, Option.None())).toEqual({
      step: "Documents",
      furthestStep: "Review",
    });
  });

  test.each<{ name: string; urlStep: Option<FraudReportFlowStep> }>([
    { name: "a step past the answers", urlStep: Option.Some("Review") },
    { name: "the submitted step", urlStep: Option.Some("Submitted") },
    { name: "the rejected step", urlStep: Option.Some("Rejected") },
    { name: "a sub-step the report doesn't go through", urlStep: Option.Some("Transfer") },
    { name: "the intro", urlStep: Option.Some("Intro") },
    { name: "an unknown step", urlStep: Option.None() },
  ])("opens the first step left to answer for $name", ({ urlStep }) => {
    expect(getOpenStep(values, urlStep)).toEqual({ step: "Card", furthestStep: "Card" });
  });
});
