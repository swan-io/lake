import type { FraudReportFormValues } from "./toInput";

export type CardAction = "Merchant" | "Police";

type CardValues = Pick<
  FraudReportFormValues,
  "isLostOrStolen" | "lostOrStolenNoticedAt" | "hasContactedMerchant" | "hasFiledPoliceComplaint"
>;

export const emptyCardAnswers: Pick<
  CardValues,
  "isLostOrStolen" | "lostOrStolenNoticedAt" | "hasContactedMerchant"
> = {
  isLostOrStolen: undefined,
  lostOrStolenNoticedAt: undefined,
  hasContactedMerchant: undefined,
};

export const getCardActions = ({
  hasContactedMerchant,
  hasFiledPoliceComplaint,
}: Pick<CardValues, "hasContactedMerchant" | "hasFiledPoliceComplaint">): CardAction[] => [
  ...(hasContactedMerchant === true ? ["Merchant" as const] : []),
  ...(hasFiledPoliceComplaint === true ? ["Police" as const] : []),
];

export const toCardValues = ({
  isLostOrStolen,
  lostOrStolenNoticedAt,
  actions,
}: {
  isLostOrStolen: boolean | undefined;
  lostOrStolenNoticedAt: string | undefined;
  actions: CardAction[];
}): CardValues => ({
  isLostOrStolen,
  lostOrStolenNoticedAt: isLostOrStolen === true ? lostOrStolenNoticedAt : undefined,
  hasContactedMerchant: actions.includes("Merchant") ? true : undefined,
  hasFiledPoliceComplaint: actions.includes("Police") ? true : undefined,
});
