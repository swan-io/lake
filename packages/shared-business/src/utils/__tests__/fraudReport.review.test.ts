import { describe, expect, test } from "vitest";
import { createFakeTransaction } from "../fraudReport/fakeApi";
import {
  getInformedParties,
  getLabelsInOrder,
  getReviewFields,
  isReviewFieldAnswered,
} from "../fraudReport/review";
import type { FraudReportFormValues } from "../fraudReport/toInput";

const card = createFakeTransaction("card-1", "CardOutDebit");
const transfer = createFakeTransaction("transfer-1", "SepaCreditTransferOut");

const answered: FraudReportFormValues = {
  transactions: [card, transfer],
  victimAccountMembershipId: "member-1",
  reportedReason: "Manipulated",
  reportedTypology: "FakeAdvisor",
  description: "Someone called me",
  discoveredAt: "2026-10-21",
  fraudsterChannels: ["Phone"],
  sharedInformationWithFraudster: ["SwanPasscode"],
  hasFiledPoliceComplaint: true,
  isLostOrStolen: true,
  lostOrStolenNoticedAt: "2026-10-21",
  hasContactedMerchant: true,
  hasContactedBankOrBeneficiary: true,
};

describe("getReviewFields", () => {
  test("lists every answer of a card, transfer and fraudster report, in display order", () => {
    expect(getReviewFields(answered)).toEqual([
      "reportedReason",
      "reportedTypology",
      "discoveredAt",
      "fraudsterChannels",
      "sharedAnswer",
      "sharedInformation",
      "informedParties",
      "isLostOrStolen",
      "lostOrStolenNoticedAt",
    ]);
  });

  test("leaves out the sub-steps the report doesn't go through", () => {
    expect(
      getReviewFields({ ...answered, transactions: [transfer], reportedReason: "Unauthorized" }),
    ).toEqual(["reportedReason", "reportedTypology", "discoveredAt", "informedParties"]);
  });

  test("keeps the optional questions the report asked, even left empty", () => {
    expect(
      getReviewFields({
        transactions: [card],
        reportedReason: "Manipulated",
        reportedTypology: "Other",
        description: "Someone called me",
        discoveredAt: " ",
        fraudsterChannels: [],
      }),
    ).toEqual([
      "reportedReason",
      "reportedTypology",
      "discoveredAt",
      "fraudsterChannels",
      "sharedAnswer",
      "informedParties",
      "isLostOrStolen",
    ]);
  });

  test("keeps who was informed in a transfer report where nobody was", () => {
    expect(
      getReviewFields({
        transactions: [transfer],
        reportedReason: "Unauthorized",
        reportedTypology: "Other",
        description: "Payments I didn't make",
      }),
    ).toEqual(["reportedReason", "reportedTypology", "discoveredAt", "informedParties"]);
  });

  test("shows the shared answer without items when nothing was shared", () => {
    const fields = getReviewFields({ ...answered, sharedInformationWithFraudster: ["None"] });

    expect(fields).toContain("sharedAnswer");
    expect(fields).not.toContain("sharedInformation");
  });

  test("shows a Yes with nothing picked, with no answer under the information shared", () => {
    const values: FraudReportFormValues = {
      ...answered,
      sharedInformationWithFraudster: undefined,
      sharedInformationAnswer: "Yes",
    };

    expect(getReviewFields(values)).toEqual(
      expect.arrayContaining(["sharedAnswer", "sharedInformation"]),
    );
    expect(isReviewFieldAnswered("sharedAnswer", values)).toBe(true);
    expect(isReviewFieldAnswered("sharedInformation", values)).toBe(false);
  });

  test("keeps the missing date when the card was lost or stolen without a date", () => {
    expect(getReviewFields({ ...answered, lostOrStolenNoticedAt: "" })).toContain(
      "lostOrStolenNoticedAt",
    );
  });

  test("leaves out the missing date when the card wasn't lost or stolen", () => {
    expect(getReviewFields({ ...answered, isLostOrStolen: false })).not.toContain(
      "lostOrStolenNoticedAt",
    );
  });
});

describe("isReviewFieldAnswered", () => {
  const requiredOnly: FraudReportFormValues = {
    transactions: [card, transfer],
    reportedReason: "Manipulated",
    reportedTypology: "Other",
    description: "Someone called me",
  };

  test("counts every answer of a filled report as answered", () => {
    expect(
      getReviewFields(answered).filter(field => !isReviewFieldAnswered(field, answered)),
    ).toEqual([]);
  });

  test("counts No as an answer, and a yes or no left unpicked as none", () => {
    expect(isReviewFieldAnswered("isLostOrStolen", requiredOnly)).toBe(false);
    expect(
      isReviewFieldAnswered("isLostOrStolen", { ...requiredOnly, isLostOrStolen: false }),
    ).toBe(true);
    expect(isReviewFieldAnswered("sharedAnswer", requiredOnly)).toBe(false);
    expect(
      isReviewFieldAnswered("sharedAnswer", {
        ...requiredOnly,
        sharedInformationWithFraudster: ["None"],
      }),
    ).toBe(true);
  });

  test("counts a missing or blank date as not answered", () => {
    expect(isReviewFieldAnswered("discoveredAt", requiredOnly)).toBe(false);
    expect(isReviewFieldAnswered("discoveredAt", { ...requiredOnly, discoveredAt: " " })).toBe(
      false,
    );
    expect(
      isReviewFieldAnswered("lostOrStolenNoticedAt", {
        ...requiredOnly,
        lostOrStolenNoticedAt: "",
      }),
    ).toBe(false);
  });

  test("counts a missing or empty list as not answered", () => {
    expect(isReviewFieldAnswered("fraudsterChannels", requiredOnly)).toBe(false);
    expect(
      isReviewFieldAnswered("fraudsterChannels", { ...requiredOnly, fraudsterChannels: [] }),
    ).toBe(false);
    expect(isReviewFieldAnswered("informedParties", requiredOnly)).toBe(false);
  });
});

describe("getInformedParties", () => {
  test("lists who was informed in a card and transfer report, in display order", () => {
    expect(getInformedParties(answered)).toEqual(["Merchant", "BankOrBeneficiary", "Police"]);
  });

  test("leaves out the merchant of a report with no card transaction", () => {
    expect(getInformedParties({ ...answered, transactions: [transfer] })).toEqual([
      "BankOrBeneficiary",
      "Police",
    ]);
  });

  test("leaves out the police complaint of a report with no transaction", () => {
    expect(getInformedParties({ ...answered, transactions: [] })).toEqual([]);
  });
});

describe("getLabelsInOrder", () => {
  test("lists the picked items' labels in the order of the label record, not the order they were picked", () => {
    const labels = { Application: "Application", Email: "Email", Sms: "SMS", Other: "Other" };

    expect(getLabelsInOrder(labels, ["Sms", "Other", "Application"])).toEqual([
      "Application",
      "SMS",
      "Other",
    ]);
  });
});
