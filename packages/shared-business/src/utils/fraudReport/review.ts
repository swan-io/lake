import { getSharedInformationChoice } from "./fraudster";
import { getCaseRail } from "./rail";
import { getDetailsSteps } from "./stepper";
import { type FraudReportFormValues, toFilled, toFilledList } from "./toInput";

export type FraudReportReviewField =
  | "reportedReason"
  | "reportedTypology"
  | "discoveredAt"
  | "fraudsterChannels"
  | "sharedInformation"
  | "isLostOrStolen"
  | "lostOrStolenNoticedAt"
  | "sharedAnswer"
  | "informedParties";

export type FraudReportInformedParty = "Merchant" | "BankOrBeneficiary" | "Police";

export const getLabelsInOrder = <Item extends string>(
  labels: Record<Item, string>,
  items: Item[],
) => (Object.keys(labels) as Item[]).filter(item => items.includes(item)).map(item => labels[item]);

export const getInformedParties = (values: FraudReportFormValues): FraudReportInformedParty[] => {
  const caseRail = getCaseRail(values.transactions).toUndefined();
  const hasCard = caseRail === "CardOnly" || caseRail === "Mixed";
  const hasTransfer = caseRail === "TransferOnly" || caseRail === "Mixed";

  return [
    ...(hasCard && values.hasContactedMerchant === true ? ["Merchant" as const] : []),
    ...(hasTransfer && values.hasContactedBankOrBeneficiary === true
      ? ["BankOrBeneficiary" as const]
      : []),
    ...((hasCard || hasTransfer) && values.hasFiledPoliceComplaint === true
      ? ["Police" as const]
      : []),
  ];
};

export const getReviewFields = (values: FraudReportFormValues): FraudReportReviewField[] => {
  const steps = getDetailsSteps(values);
  const hasCard = steps.includes("Card");
  const hasFraudster = steps.includes("Fraudster");
  const shared = getSharedInformationChoice(
    values.sharedInformationWithFraudster,
    values.sharedInformationAnswer,
  );

  const asked: Record<FraudReportReviewField, boolean> = {
    reportedReason: values.reportedReason !== undefined,
    reportedTypology: values.reportedTypology !== undefined,
    discoveredAt: true,
    fraudsterChannels: hasFraudster,
    sharedInformation: hasFraudster && shared.answer === "Yes",
    isLostOrStolen: hasCard,
    lostOrStolenNoticedAt: hasCard && values.isLostOrStolen === true,
    sharedAnswer: hasFraudster,
    informedParties: hasCard || steps.includes("Transfer"),
  };

  const order: FraudReportReviewField[] = [
    "reportedReason",
    "reportedTypology",
    "discoveredAt",
    "fraudsterChannels",
    "sharedAnswer",
    "sharedInformation",
    "informedParties",
    "isLostOrStolen",
    "lostOrStolenNoticedAt",
  ];

  return order.filter(field => asked[field]);
};

export const isReviewFieldAnswered = (
  field: FraudReportReviewField,
  values: FraudReportFormValues,
) => {
  const shared = getSharedInformationChoice(
    values.sharedInformationWithFraudster,
    values.sharedInformationAnswer,
  );

  const answered: Record<FraudReportReviewField, boolean> = {
    reportedReason: values.reportedReason !== undefined,
    reportedTypology: values.reportedTypology !== undefined,
    discoveredAt: toFilled(values.discoveredAt).isSome(),
    fraudsterChannels: toFilledList(values.fraudsterChannels).isSome(),
    sharedInformation: shared.items.length > 0,
    isLostOrStolen: values.isLostOrStolen !== undefined,
    lostOrStolenNoticedAt: toFilled(values.lostOrStolenNoticedAt).isSome(),
    sharedAnswer: shared.answer !== undefined,
    informedParties: getInformedParties(values).length > 0,
  };

  return answered[field];
};
