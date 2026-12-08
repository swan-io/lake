import { Option, Result } from "@bloodyowl/boxed";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { createFakeFraudReportApi, createFakeTransaction } from "../fraudReport/fakeApi";
import { toFormValues } from "../fraudReport/prefill";
import { getCaseRail, getTransactionRail } from "../fraudReport/rail";
import { FraudReportFormValues, toDraftInput, toUpdateInput } from "../fraudReport/toInput";
import { MAX_TRANSACTIONS } from "../fraudReport/transactions";
import type { FraudCardDetails, FraudDetails, FraudReportCase } from "../fraudReport/types";
import {
  isNotInFuture,
  toApiDate,
  toDisplayedDate,
  validateDescription,
  validateDiscoveryDetails,
  validateDisplayedDate,
  validateExternalReference,
  validateNotInFuture,
  validateSelected,
  validateSharedInformation,
  validateTransactionIds,
} from "../fraudReport/validation";

const card1 = createFakeTransaction("card-1", "CardOutDebit");
const card2 = createFakeTransaction("card-2", "CardOutDebit");
const transfer1 = createFakeTransaction("transfer-1", "SepaCreditTransferOut");
const transfer2 = createFakeTransaction("transfer-2", "SepaCreditTransferOut");

const DESCRIPTION_REGEX = /^(?=[\s\S]*\S)[\s\S]{1,2000}$/;
const DISCOVERY_DETAILS_REGEX = /^(?=[\s\S]*\S)[\s\S]{1,1000}$/;
const EXTERNAL_REFERENCE_REGEX = /^[\x20-\x7E]{1,255}$/;

describe("getTransactionRail", () => {
  test("gives the card rail to outgoing card debits", () => {
    expect(getTransactionRail("CardOutDebit")).toEqual(Option.Some("Card"));
  });

  test.each([
    "SepaCreditTransferOut",
    "SepaInstantCreditTransferOut",
    "InternationalCreditTransferOut",
    "InternalCreditTransferOut",
  ])("gives the transfer rail to %s", type => {
    expect(getTransactionRail(type)).toEqual(Option.Some("Transfer"));
  });

  test.each([
    "CardOutAuthorization",
    "CardOutDebitReversal",
    "CardOutCredit",
    "CardOutCreditReversal",
    "CardInCredit",
    "CardInChargeback",
    "CardInChargebackReversal",
    "SepaCreditTransferOutReturn",
    "SepaCreditTransferOutRecall",
    "SepaCreditTransferIn",
    "SepaCreditTransferInReturn",
    "SepaCreditTransferInRecall",
    "SepaInstantCreditTransferOutRecall",
    "SepaInstantCreditTransferIn",
    "SepaInstantCreditTransferInRecall",
    "InternationalCreditTransferOutReturn",
    "InternationalCreditTransferIn",
    "InternationalCreditTransferInReturn",
    "InternalCreditTransferOutReturn",
    "InternalCreditTransferOutRecall",
    "InternalCreditTransferIn",
    "InternalCreditTransferInReturn",
    "InternalCreditTransferInRecall",
    "SepaDirectDebitOut",
    "SepaDirectDebitOutReturn",
    "SepaDirectDebitOutReversal",
    "SepaDirectDebitIn",
    "SepaDirectDebitInReturn",
    "SepaDirectDebitInReversal",
    "InternalDirectDebitOut",
    "InternalDirectDebitOutReturn",
    "InternalDirectDebitIn",
    "InternalDirectDebitInReturn",
    "CheckIn",
    "CheckInReturn",
    "FeesOut",
    "FeesIn",
    "",
  ])("gives no rail to %s, which can't be reported", type => {
    expect(getTransactionRail(type)).toEqual(Option.None());
  });
});

describe("getCaseRail", () => {
  test("is card-only when every transaction is a card transaction", () => {
    expect(getCaseRail([card1, card2])).toEqual(Option.Some("CardOnly"));
  });

  test("is transfer-only when every transaction is a transfer", () => {
    expect(getCaseRail([transfer1, transfer2])).toEqual(Option.Some("TransferOnly"));
  });

  test("is mixed when the selection holds both rails", () => {
    expect(getCaseRail([transfer1, card1])).toEqual(Option.Some("Mixed"));
  });

  test("has no rail without transactions", () => {
    expect(getCaseRail([])).toEqual(Option.None());
  });
});

describe("validateTransactionIds", () => {
  test("requires at least one transaction", () => {
    expect(validateTransactionIds([])).toBe("Required");
  });

  test("refuses duplicates", () => {
    expect(validateTransactionIds(["card-1", "transfer-1", "card-1"])).toBe("Duplicates");
  });

  test("accepts unique transaction IDs", () => {
    expect(validateTransactionIds(["card-1"])).toBeUndefined();
    expect(validateTransactionIds(["card-1", "transfer-1"])).toBeUndefined();
  });

  test("accepts the most transactions a report takes, rejects one more", () => {
    const ids = Array.from({ length: MAX_TRANSACTIONS + 1 }, (_, index) => `transfer-${index}`);

    expect(validateTransactionIds(ids.slice(0, MAX_TRANSACTIONS))).toBeUndefined();
    expect(validateTransactionIds(ids)).toBe("TooMany");
  });
});

describe("validateSelected", () => {
  test("requires a value", () => {
    expect(validateSelected(undefined)).toBe("Required");
  });

  test("accepts a selected value", () => {
    expect(validateSelected("Manipulated")).toBeUndefined();
  });
});

describe("validateNotInFuture", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-11-20T10:00:00.000Z"));
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllEnvs();
  });

  test("accepts today and past dates", () => {
    expect(validateNotInFuture("2026-11-20")).toBeUndefined();
    expect(validateNotInFuture("2026-11-19")).toBeUndefined();
    expect(validateNotInFuture("2025-01-01")).toBeUndefined();
  });

  test("refuses dates after today", () => {
    expect(validateNotInFuture("2026-11-21")).toBe("DateInFuture");
    expect(validateNotInFuture("2027-01-01")).toBe("DateInFuture");
  });

  test("takes today from Paris time in winter", () => {
    vi.stubEnv("TZ", "UTC");
    vi.setSystemTime(new Date("2026-11-20T22:59:59.000Z"));
    expect(validateNotInFuture("2026-11-20")).toBeUndefined();
    expect(validateNotInFuture("2026-11-21")).toBe("DateInFuture");

    vi.setSystemTime(new Date("2026-11-20T23:30:00.000Z"));
    expect(validateNotInFuture("2026-11-21")).toBeUndefined();
    expect(validateNotInFuture("2026-11-22")).toBe("DateInFuture");
  });

  test("takes today from Paris time in summer", () => {
    vi.stubEnv("TZ", "UTC");
    vi.setSystemTime(new Date("2026-06-20T21:59:59.000Z"));
    expect(validateNotInFuture("2026-06-20")).toBeUndefined();
    expect(validateNotInFuture("2026-06-21")).toBe("DateInFuture");

    vi.setSystemTime(new Date("2026-06-20T22:30:00.000Z"));
    expect(validateNotInFuture("2026-06-21")).toBeUndefined();
    expect(validateNotInFuture("2026-06-22")).toBe("DateInFuture");
  });

  test("refuses tomorrow in Paris, even where it is already tomorrow", () => {
    vi.stubEnv("TZ", "Pacific/Auckland");
    vi.setSystemTime(new Date("2026-11-20T12:30:00.000Z"));
    expect(validateNotInFuture("2026-11-20")).toBeUndefined();
    expect(validateNotInFuture("2026-11-21")).toBe("DateInFuture");
  });

  test("accepts today in Paris, even where it is still yesterday", () => {
    vi.stubEnv("TZ", "America/Los_Angeles");
    vi.setSystemTime(new Date("2026-11-20T23:30:00.000Z"));
    expect(validateNotInFuture("2026-11-21")).toBeUndefined();
    expect(validateNotInFuture("2026-11-22")).toBe("DateInFuture");
  });

  test("refuses anything that isn't a YYYY-MM-DD date", () => {
    expect(validateNotInFuture("20/11/2026")).toBe("InvalidDate");
    expect(validateNotInFuture("2026-13-45")).toBe("InvalidDate");
    expect(validateNotInFuture("2026-11-20T10:00:00.000Z")).toBe("InvalidDate");
    expect(validateNotInFuture("yesterday")).toBe("InvalidDate");
  });

  test("accepts an empty value, as both dates are optional", () => {
    expect(validateNotInFuture(undefined)).toBeUndefined();
    expect(validateNotInFuture("")).toBeUndefined();
  });
});

describe("validateDisplayedDate", () => {
  const validate = validateDisplayedDate("DD/MM/YYYY");

  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-11-20T10:00:00.000Z"));
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllEnvs();
  });

  test("accepts an empty value, as both dates are optional", () => {
    expect(validate(undefined)).toBeUndefined();
    expect(validate("")).toBeUndefined();
  });

  test("refuses a date missing its day, month or year", () => {
    expect(validate("2")).toBe("IncompleteDate");
    expect(validate("21/10")).toBe("IncompleteDate");
    expect(validate("21/10/202")).toBe("IncompleteDate");
  });

  test("refuses a date that doesn't exist", () => {
    expect(validate("31/02/2026")).toBe("InvalidDate");
    expect(validate("00/10/2026")).toBe("InvalidDate");
    expect(validate("21/13/2026")).toBe("InvalidDate");
  });

  test("accepts today and past dates, and refuses dates after today", () => {
    expect(validate("20/11/2026")).toBeUndefined();
    expect(validate("21/10/2026")).toBeUndefined();
    expect(validate("21/11/2026")).toBe("DateInFuture");
  });

  test("takes today from Paris time", () => {
    vi.stubEnv("TZ", "UTC");
    vi.setSystemTime(new Date("2026-11-20T23:30:00.000Z"));
    expect(validate("21/11/2026")).toBeUndefined();
    expect(validate("22/11/2026")).toBe("DateInFuture");
  });

  test("reads the date in the given format", () => {
    expect(validateDisplayedDate("MM/DD/YYYY")("10/21/2026")).toBeUndefined();
    expect(validateDisplayedDate("MM/DD/YYYY")("21/10/2026")).toBe("InvalidDate");
  });
});

describe("isNotInFuture", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-11-20T10:00:00.000Z"));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  test("lets the calendar pick today and earlier days only", () => {
    expect(isNotInFuture({ year: 2026, month: 10, day: 20 })).toBe(true);
    expect(isNotInFuture({ year: 2026, month: 9, day: 31 })).toBe(true);
    expect(isNotInFuture({ year: 2026, month: 10, day: 21 })).toBe(false);
  });
});

describe("toDisplayedDate and toApiDate", () => {
  test("show a saved date in the given format", () => {
    expect(toDisplayedDate("2026-10-21", "DD/MM/YYYY")).toBe("21/10/2026");
    expect(toDisplayedDate("2026-10-21", "MM/DD/YYYY")).toBe("10/21/2026");
  });

  test("send a saved date back unchanged", () => {
    expect(toApiDate(toDisplayedDate("2026-10-21", "DD/MM/YYYY"), "DD/MM/YYYY")).toBe("2026-10-21");
    expect(toApiDate("10/21/2026", "MM/DD/YYYY")).toBe("2026-10-21");
  });

  test("keep an empty date empty", () => {
    expect(toDisplayedDate(undefined, "DD/MM/YYYY")).toBeUndefined();
    expect(toApiDate(undefined, "DD/MM/YYYY")).toBeUndefined();
    expect(toApiDate("", "DD/MM/YYYY")).toBeUndefined();
  });
});

describe("validateSharedInformation", () => {
  test("refuses None with other values", () => {
    expect(validateSharedInformation(["None", "CardDetails"])).toBe("NoneWithOtherValues");
    expect(validateSharedInformation(["SwanPasscode", "Other", "None"])).toBe(
      "NoneWithOtherValues",
    );
  });

  test("accepts None alone", () => {
    expect(validateSharedInformation(["None"])).toBeUndefined();
  });

  test("accepts any other values, or no answer", () => {
    expect(validateSharedInformation(["CardDetails", "BankDetails"])).toBeUndefined();
    expect(validateSharedInformation([])).toBeUndefined();
    expect(validateSharedInformation(undefined)).toBeUndefined();
  });
});

describe("validateDescription", () => {
  test("requires text that isn't only whitespace", () => {
    expect(validateDescription(undefined)).toBe("Required");
    expect(validateDescription("")).toBe("Required");
    expect(validateDescription("  \n\t ")).toBe("Required");
  });

  test("refuses more than 2000 characters", () => {
    expect(validateDescription("a".repeat(2001))).toBe("TooLong");
  });

  test("accepts up to 2000 characters, line breaks included", () => {
    expect(validateDescription("a")).toBeUndefined();
    expect(validateDescription("My card was used\nin a shop I never went to.")).toBeUndefined();
    expect(validateDescription("a".repeat(2000))).toBeUndefined();
  });

  test.each(["", " ", "\n", "a", " a ", "é\n\nè", "a".repeat(2000), "a".repeat(2001)])(
    "agrees with the format documented by the API (sample %#)",
    sample => {
      expect(validateDescription(sample) == null).toBe(DESCRIPTION_REGEX.test(sample));
    },
  );
});

describe("validateDiscoveryDetails", () => {
  test("refuses more than 1000 characters", () => {
    expect(validateDiscoveryDetails("a".repeat(1001))).toBe("TooLong");
  });

  test("accepts up to 1000 characters", () => {
    expect(validateDiscoveryDetails("I saw it on my statement.")).toBeUndefined();
    expect(validateDiscoveryDetails("a".repeat(1000))).toBeUndefined();
  });

  test("accepts an empty value, as the field is optional", () => {
    expect(validateDiscoveryDetails(undefined)).toBeUndefined();
    expect(validateDiscoveryDetails("")).toBeUndefined();
    expect(validateDiscoveryDetails("   ")).toBeUndefined();
  });

  test.each(["a", " a ", "é\n\nè", "a".repeat(1000), "a".repeat(1001)])(
    "agrees with the format documented by the API for values that are sent (sample %#)",
    sample => {
      expect(validateDiscoveryDetails(sample) == null).toBe(DISCOVERY_DETAILS_REGEX.test(sample));
    },
  );
});

describe("validateExternalReference", () => {
  test("refuses characters outside printable ASCII", () => {
    expect(validateExternalReference("réf-123")).toBe("InvalidCharacters");
    expect(validateExternalReference("ref\n123")).toBe("InvalidCharacters");
    expect(validateExternalReference("ref\t123")).toBe("InvalidCharacters");
    expect(validateExternalReference("ref\x1F")).toBe("InvalidCharacters");
    expect(validateExternalReference("ref\x7F")).toBe("InvalidCharacters");
    expect(validateExternalReference("ref 🙂")).toBe("InvalidCharacters");
  });

  test("refuses more than 255 characters", () => {
    expect(validateExternalReference("a".repeat(256))).toBe("TooLong");
  });

  test("accepts up to 255 printable ASCII characters", () => {
    expect(validateExternalReference("REF-2026/11 #42 ~ok")).toBeUndefined();
    expect(validateExternalReference("a".repeat(255))).toBeUndefined();
  });

  test("accepts an empty value, as the field is optional", () => {
    expect(validateExternalReference(undefined)).toBeUndefined();
    expect(validateExternalReference("")).toBeUndefined();
  });

  test.each(["a", " ", "REF 1", "réf", "a\nb", "a".repeat(255), "a".repeat(256)])(
    "agrees with the format documented by the API for values that are sent (sample %#)",
    sample => {
      expect(validateExternalReference(sample) == null).toBe(EXTERNAL_REFERENCE_REGEX.test(sample));
    },
  );
});

const incident = {
  reportedReason: "Manipulated",
  reportedTypology: "FakeAdvisor",
  description: "Someone called me pretending to be my bank.",
} satisfies Partial<FraudReportFormValues>;

const filled: Omit<FraudReportFormValues, "transactions"> = {
  ...incident,
  victimAccountMembershipId: "member-1",
  discoveredAt: "2026-11-18",
  discoveryDetails: "I saw it on my statement.",
  fraudsterChannels: ["Phone", "Sms"],
  sharedInformationWithFraudster: ["VerificationCode"],
  isLostOrStolen: true,
  lostOrStolenNoticedAt: "2026-11-17",
  externalReference: "REF-42",
};

const fraudDetails: FraudDetails = {
  reportedReason: "Manipulated",
  reportedTypology: "FakeAdvisor",
  description: "Someone called me pretending to be my bank.",
  discoveredAt: "2026-11-18",
  discoveryDetails: "I saw it on my statement.",
  fraudsterChannels: ["Phone", "Sms"],
  sharedInformationWithFraudster: ["VerificationCode"],
  hasFiledPoliceComplaint: null,
};

const fraudCardDetails: FraudCardDetails = {
  isLostOrStolen: true,
  lostOrStolenNoticedAt: "2026-11-17",
  hasContactedMerchant: null,
};

describe("toDraftInput", () => {
  test("sends only the transaction IDs when nothing else is filled", () => {
    expect(toDraftInput({ transactions: [card1, transfer1] })).toStrictEqual({
      transactionIds: ["card-1", "transfer-1"],
    });
  });

  test("sends the card details and no victim on a card-only case", () => {
    expect(toDraftInput({ ...filled, transactions: [card1, card2] })).toStrictEqual({
      transactionIds: ["card-1", "card-2"],
      fraudDetails,
      fraudCardDetails,
      externalReference: "REF-42",
    });
  });

  test("sends the victim and no card details on a transfer-only case", () => {
    expect(toDraftInput({ ...filled, transactions: [transfer1, transfer2] })).toStrictEqual({
      transactionIds: ["transfer-1", "transfer-2"],
      fraudDetails,
      victimAccountMembershipId: "member-1",
      externalReference: "REF-42",
    });
  });

  test("sends the card details and no victim on a mixed case", () => {
    expect(toDraftInput({ ...filled, transactions: [transfer1, card1] })).toStrictEqual({
      transactionIds: ["transfer-1", "card-1"],
      fraudDetails,
      fraudCardDetails,
      externalReference: "REF-42",
    });
  });

  test("leaves the transfer details out until they are answered", () => {
    expect(toDraftInput({ ...filled, transactions: [transfer1] })).not.toHaveProperty(
      "fraudTransferDetails",
    );
    expect(toDraftInput({ ...filled, transactions: [transfer1, card1] })).not.toHaveProperty(
      "fraudTransferDetails",
    );
  });

  test("sends the transfer details once answered, only on a case with transfers", () => {
    const answered = { ...filled, hasContactedBankOrBeneficiary: true };

    expect(toDraftInput({ ...answered, transactions: [transfer1] }).fraudTransferDetails).toEqual({
      hasContactedBankOrBeneficiary: true,
    });
    expect(
      toDraftInput({ ...answered, transactions: [transfer1, card1] }).fraudTransferDetails,
    ).toEqual({ hasContactedBankOrBeneficiary: true });
    expect(toDraftInput({ ...answered, transactions: [card1] })).not.toHaveProperty(
      "fraudTransferDetails",
    );
  });

  test("leaves the victim out of a transfer-only case until one is picked", () => {
    expect(toDraftInput({ ...incident, transactions: [transfer1] })).not.toHaveProperty(
      "victimAccountMembershipId",
    );
  });

  test.each([
    ["reason", { reportedReason: undefined }],
    ["fraud type", { reportedTypology: undefined }],
    ["description", { description: undefined }],
    ["description", { description: "  \n " }],
  ])("leaves the fraud details out while the %s is missing", (_, missing) => {
    expect(toDraftInput({ ...filled, ...missing, transactions: [transfer1] })).not.toHaveProperty(
      "fraudDetails",
    );
  });

  test("sends null for the optional fraud details left empty", () => {
    expect(
      toDraftInput({
        ...incident,
        discoveredAt: "",
        discoveryDetails: "   ",
        fraudsterChannels: [],
        sharedInformationWithFraudster: [],
        transactions: [card1],
      }),
    ).toStrictEqual({
      transactionIds: ["card-1"],
      fraudDetails: {
        ...incident,
        discoveredAt: null,
        discoveryDetails: null,
        fraudsterChannels: null,
        sharedInformationWithFraudster: null,
        hasFiledPoliceComplaint: null,
      },
    });
  });

  test("keeps the description as the user typed it", () => {
    const description = "  First line\n\nSecond line  ";
    expect(
      toDraftInput({ ...incident, description, transactions: [card1] }).fraudDetails?.description,
    ).toBe(description);
  });

  test("leaves the card details out until one of them is answered", () => {
    expect(toDraftInput({ ...incident, transactions: [card1] })).not.toHaveProperty(
      "fraudCardDetails",
    );
    expect(
      toDraftInput({ ...incident, lostOrStolenNoticedAt: "", transactions: [card1] }),
    ).not.toHaveProperty("fraudCardDetails");
  });

  test("sends the actions taken from the form", () => {
    const input = toDraftInput({
      ...incident,
      hasFiledPoliceComplaint: true,
      hasContactedMerchant: true,
      transactions: [card1],
    });

    expect(input.fraudDetails?.hasFiledPoliceComplaint).toBe(true);
    expect(input.fraudCardDetails).toStrictEqual({
      isLostOrStolen: null,
      lostOrStolenNoticedAt: null,
      hasContactedMerchant: true,
    });
  });

  test("sends null for the card detail left empty", () => {
    expect(
      toDraftInput({ isLostOrStolen: false, transactions: [card1] }).fraudCardDetails,
    ).toStrictEqual({
      isLostOrStolen: false,
      lostOrStolenNoticedAt: null,
      hasContactedMerchant: null,
    });
    expect(
      toDraftInput({ lostOrStolenNoticedAt: "2026-11-17", transactions: [card1] }).fraudCardDetails,
    ).toStrictEqual({
      isLostOrStolen: null,
      lostOrStolenNoticedAt: "2026-11-17",
      hasContactedMerchant: null,
    });
  });

  test("leaves an empty external reference out", () => {
    expect(toDraftInput({ externalReference: "", transactions: [card1] })).toStrictEqual({
      transactionIds: ["card-1"],
    });
  });
});

describe("toUpdateInput", () => {
  const savedCase = { id: "case-1" };
  const disputeCaseId = savedCase.id;

  const cardGroups = { fraudCardDetails: expect.any(Object) };
  const mixedGroups = {
    ...cardGroups,
    fraudTransferDetails: { hasContactedBankOrBeneficiary: null },
  };

  test("sends the card details and no victim on a card-only case", () => {
    expect(
      toUpdateInput({
        disputeCaseId: savedCase.id,
        values: { ...filled, transactions: [card1, card2] },
        savedTransactionIds: ["card-1"],
      }),
    ).toStrictEqual({
      disputeCaseId,
      transactionIds: ["card-1", "card-2"],
      fraudDetails,
      fraudCardDetails,
      externalReference: "REF-42",
    });
  });

  test("sends the victim and no card details on a transfer-only case", () => {
    expect(
      toUpdateInput({
        disputeCaseId: savedCase.id,
        values: { ...filled, transactions: [transfer1] },
        savedTransactionIds: ["transfer-1", "card-1"],
      }),
    ).toStrictEqual({
      disputeCaseId,
      transactionIds: ["transfer-1"],
      fraudDetails,
      fraudTransferDetails: { hasContactedBankOrBeneficiary: null },
      victimAccountMembershipId: "member-1",
      externalReference: "REF-42",
    });
  });

  test("sends the card details and no victim on a mixed case", () => {
    expect(
      toUpdateInput({
        disputeCaseId: savedCase.id,
        values: { ...filled, transactions: [transfer1, card1] },
        savedTransactionIds: ["transfer-1"],
      }),
    ).toStrictEqual({
      disputeCaseId,
      transactionIds: ["transfer-1", "card-1"],
      fraudDetails,
      fraudCardDetails,
      fraudTransferDetails: { hasContactedBankOrBeneficiary: null },
      externalReference: "REF-42",
    });
  });

  test("sends the transfer details from the form on a case with transfers", () => {
    const values = { ...filled, hasContactedBankOrBeneficiary: true };

    expect(
      toUpdateInput({
        disputeCaseId: savedCase.id,
        values: { ...values, transactions: [transfer1] },
        savedTransactionIds: ["transfer-1"],
      }).fraudTransferDetails,
    ).toStrictEqual({ hasContactedBankOrBeneficiary: true });
    expect(
      toUpdateInput({
        disputeCaseId: savedCase.id,
        values: { ...values, transactions: [transfer1, card1] },
        savedTransactionIds: ["transfer-1", "card-1"],
      }).fraudTransferDetails,
    ).toStrictEqual({ hasContactedBankOrBeneficiary: true });
  });

  test("never sends transfer details on a card-only case", () => {
    expect(
      toUpdateInput({
        disputeCaseId: savedCase.id,
        values: { ...filled, hasContactedBankOrBeneficiary: true, transactions: [card1] },
        savedTransactionIds: ["card-1"],
      }),
    ).not.toHaveProperty("fraudTransferDetails");
  });

  test("clears the fraudster answers once no fraudster convinced the user", () => {
    expect(
      toUpdateInput({
        disputeCaseId: savedCase.id,
        values: { ...filled, reportedReason: "Unauthorized", transactions: [card1] },
        savedTransactionIds: ["card-1"],
      }).fraudDetails,
    ).toStrictEqual({
      ...fraudDetails,
      reportedReason: "Unauthorized",
      fraudsterChannels: null,
      sharedInformationWithFraudster: null,
    });
  });

  test("leaves the transaction IDs out when the selection didn't change", () => {
    expect(
      toUpdateInput({
        disputeCaseId: savedCase.id,
        values: { ...incident, transactions: [card1, transfer1] },
        savedTransactionIds: ["transfer-1", "card-1"],
      }),
    ).toStrictEqual({
      disputeCaseId,
      fraudDetails: expect.any(Object),
      fraudCardDetails: expect.any(Object),
      fraudTransferDetails: expect.any(Object),
    });
  });

  test.each([
    ["a transaction was added", [card1, card2], ["card-1"], cardGroups],
    ["a transaction was removed", [card1], ["card-1", "card-2"], cardGroups],
    ["a transaction was swapped", [card1, transfer1], ["card-1", "card-2"], mixedGroups],
    ["a transaction is there twice", [card1, card1], ["card-1", "card-2"], cardGroups],
  ])("sends the whole selection when %s", (_, transactions, savedTransactionIds, groups) => {
    expect(
      toUpdateInput({ disputeCaseId: savedCase.id, values: { transactions }, savedTransactionIds }),
    ).toStrictEqual({
      disputeCaseId,
      transactionIds: transactions.map(({ id }) => id),
      ...groups,
    });
  });

  test("sends the transfer details even when empty, so removed answers are cleared", () => {
    expect(
      toUpdateInput({
        disputeCaseId: savedCase.id,
        values: { transactions: [transfer1] },
        savedTransactionIds: ["transfer-1"],
      }),
    ).toStrictEqual({
      disputeCaseId,
      fraudTransferDetails: { hasContactedBankOrBeneficiary: null },
    });
  });

  test("sends the card details even when empty, so removed answers are cleared", () => {
    expect(
      toUpdateInput({
        disputeCaseId: savedCase.id,
        values: { transactions: [card1] },
        savedTransactionIds: ["card-1"],
      }),
    ).toStrictEqual({
      disputeCaseId,
      fraudCardDetails: {
        isLostOrStolen: null,
        lostOrStolenNoticedAt: null,
        hasContactedMerchant: null,
      },
    });
  });

  test("clears the external reference when it was emptied", () => {
    expect(
      toUpdateInput({
        disputeCaseId: savedCase.id,
        values: { externalReference: "", transactions: [card1] },
        savedTransactionIds: ["card-1"],
      }),
    ).toStrictEqual({
      disputeCaseId,
      fraudCardDetails: {
        isLostOrStolen: null,
        lostOrStolenNoticedAt: null,
        hasContactedMerchant: null,
      },
      externalReference: null,
    });
  });

  test("keeps the stored external reference when the form has none", () => {
    expect(
      toUpdateInput({
        disputeCaseId: savedCase.id,
        values: { ...incident, transactions: [card1] },
        savedTransactionIds: ["card-1"],
      }),
    ).not.toHaveProperty("externalReference");
  });

  test("holds the card details and the victim back while no transaction is selected", () => {
    expect(
      toUpdateInput({
        disputeCaseId: savedCase.id,
        values: { ...filled, transactions: [] },
        savedTransactionIds: [],
      }),
    ).toStrictEqual({ disputeCaseId, fraudDetails, externalReference: "REF-42" });
  });

  test("sends the actions taken from the form", () => {
    const input = toUpdateInput({
      disputeCaseId: savedCase.id,
      values: { ...filled, hasContactedMerchant: true, transactions: [card1] },
      savedTransactionIds: ["card-1"],
    });

    expect(input.fraudDetails?.hasFiledPoliceComplaint).toBeNull();
    expect(input.fraudCardDetails?.hasContactedMerchant).toBe(true);
  });
});

describe("inputs sent to the API", () => {
  const createApi = () =>
    createFakeFraudReportApi({
      transactions: [
        {
          id: "card-1",
          accountId: "account-1",
          type: "CardOutDebit",
          cardholderAccountMembershipId: "member-2",
        },
        { id: "transfer-1", accountId: "account-1", type: "SepaCreditTransferOut" },
      ],
      accountMemberships: [
        { id: "member-1", accountId: "account-1" },
        { id: "member-2", accountId: "account-1" },
      ],
    });

  const getCase = (result: Result<FraudReportCase, unknown>) =>
    result.match({
      Ok: value => value,
      Error: error => {
        throw new Error(`The API refused the input: ${JSON.stringify(error)}`);
      },
    });

  test("a card-only draft is accepted, with its card details and the cardholder as victim", async () => {
    const created = getCase(
      await createApi().draft(toDraftInput({ ...filled, transactions: [card1] })),
    );

    expect(created.fraudCardDetails).toMatchObject({ isLostOrStolen: true });
    expect(created.victimAccountMembershipId).toBe("member-2");
  });

  test("a transfer-only draft is accepted, with the victim picked in the form", async () => {
    const created = getCase(
      await createApi().draft(toDraftInput({ ...filled, transactions: [transfer1] })),
    );

    expect(created.fraudCardDetails).toBeNull();
    expect(created.victimAccountMembershipId).toBe("member-1");
  });

  test("a mixed draft is accepted, with its card details and the cardholder as victim", async () => {
    const created = getCase(
      await createApi().draft(toDraftInput({ ...filled, transactions: [transfer1, card1] })),
    );

    expect(created.fraudCardDetails).toMatchObject({ isLostOrStolen: true });
    expect(created.victimAccountMembershipId).toBe("member-2");
  });

  test("an update is accepted when the selection moves from card-only to transfer-only", async () => {
    const api = createApi();
    const savedCase = getCase(await api.draft(toDraftInput({ ...filled, transactions: [card1] })));

    const updated = getCase(
      await api.update(
        toUpdateInput({
          disputeCaseId: savedCase.id,
          values: { ...filled, transactions: [transfer1] },
          savedTransactionIds: ["card-1"],
        }),
      ),
    );

    expect(updated.transactions).toStrictEqual([transfer1]);
    expect(updated.fraudCardDetails).toBeNull();
    expect(updated.victimAccountMembershipId).toBe("member-1");
  });

  test("an update is accepted when the selection moves from transfer-only to card-only", async () => {
    const api = createApi();
    const savedCase = getCase(
      await api.draft(toDraftInput({ ...filled, transactions: [transfer1] })),
    );

    const updated = getCase(
      await api.update(
        toUpdateInput({
          disputeCaseId: savedCase.id,
          values: { ...filled, transactions: [card1] },
          savedTransactionIds: ["transfer-1"],
        }),
      ),
    );

    expect(updated.transactions).toStrictEqual([card1]);
    expect(updated.fraudCardDetails).toMatchObject({ isLostOrStolen: true });
    expect(updated.victimAccountMembershipId).toBe("member-2");
  });

  test("an update clears an action the user removed", async () => {
    const api = createApi();
    const savedCase = getCase(
      await api.draft({
        transactionIds: ["card-1"],
        fraudCardDetails: { hasContactedMerchant: true },
      }),
    );

    const updated = getCase(
      await api.update(
        toUpdateInput({
          disputeCaseId: savedCase.id,
          values: { ...toFormValues(savedCase), hasContactedMerchant: undefined },
          savedTransactionIds: ["card-1"],
        }),
      ),
    );

    expect(updated.fraudCardDetails?.hasContactedMerchant).toBeNull();
  });

  test("a transfer answer is accepted and stored, and not sent once only cards are left", async () => {
    const api = createApi();
    const values = { ...filled, hasContactedBankOrBeneficiary: true };
    const savedCase = getCase(
      await api.draft(toDraftInput({ ...values, transactions: [transfer1, card1] })),
    );

    expect(savedCase.fraudTransferDetails).toStrictEqual({ hasContactedBankOrBeneficiary: true });

    const updated = getCase(
      await api.update(
        toUpdateInput({
          disputeCaseId: savedCase.id,
          values: { ...values, transactions: [card1] },
          savedTransactionIds: ["transfer-1", "card-1"],
        }),
      ),
    );

    expect(updated.fraudTransferDetails).toBeNull();
  });

  test("an update clears a transfer action the user removed", async () => {
    const api = createApi();
    const savedCase = getCase(
      await api.draft({
        transactionIds: ["transfer-1"],
        fraudTransferDetails: { hasContactedBankOrBeneficiary: true },
      }),
    );

    const updated = getCase(
      await api.update(
        toUpdateInput({
          disputeCaseId: savedCase.id,
          values: { ...toFormValues(savedCase), hasContactedBankOrBeneficiary: undefined },
          savedTransactionIds: ["transfer-1"],
        }),
      ),
    );

    expect(updated.fraudTransferDetails?.hasContactedBankOrBeneficiary).toBeNull();
  });

  test("an update keeps the details another client stored on a resumed draft", async () => {
    const api = createApi();
    const savedCase = getCase(
      await api.draft({
        transactionIds: ["card-1", "transfer-1"],
        fraudDetails: { ...incident, hasFiledPoliceComplaint: true },
        fraudCardDetails: { hasContactedMerchant: true },
        fraudTransferDetails: { hasContactedBankOrBeneficiary: true },
      }),
    );

    const updated = getCase(
      await api.update(
        toUpdateInput({
          disputeCaseId: savedCase.id,
          values: { ...toFormValues(savedCase), ...filled, transactions: [card1, transfer1] },
          savedTransactionIds: ["card-1", "transfer-1"],
        }),
      ),
    );

    expect(updated.fraudDetails?.hasFiledPoliceComplaint).toBe(true);
    expect(updated.fraudCardDetails).toStrictEqual({
      isLostOrStolen: true,
      lostOrStolenNoticedAt: "2026-11-17",
      hasContactedMerchant: true,
    });
    expect(updated.fraudTransferDetails).toStrictEqual({ hasContactedBankOrBeneficiary: true });
  });
});
