import type { SupportedLanguage } from "../i18n";
import type { FraudReportFormValues } from "./toInput";

export const getBlockCardsArticleUrl = (language: SupportedLanguage) =>
  `https://support.swan.io/hc/${language === "en" || language === "de" ? "en-150" : language}/articles/18538920070045`;

export type CardAction = "Merchant" | "BankOrBeneficiary" | "Police";

type CardValues = Pick<
  FraudReportFormValues,
  | "isLostOrStolen"
  | "lostOrStolenNoticedAt"
  | "hasContactedMerchant"
  | "hasContactedBankOrBeneficiary"
  | "hasFiledPoliceComplaint"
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
  hasContactedBankOrBeneficiary,
  hasFiledPoliceComplaint,
}: Pick<
  CardValues,
  "hasContactedMerchant" | "hasContactedBankOrBeneficiary" | "hasFiledPoliceComplaint"
>): CardAction[] => [
  ...(hasContactedMerchant === true ? ["Merchant" as const] : []),
  ...(hasContactedBankOrBeneficiary === true ? ["BankOrBeneficiary" as const] : []),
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
  hasContactedBankOrBeneficiary: actions.includes("BankOrBeneficiary") ? true : undefined,
  hasFiledPoliceComplaint: actions.includes("Police") ? true : undefined,
});
