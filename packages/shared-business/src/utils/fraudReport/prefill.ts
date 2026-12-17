import { getSharedInformationChoice } from "./fraudster";
import { FraudReportFormValues, toFilledList } from "./toInput";
import type { FraudReportCase } from "./types";

export const toFormValues = ({
  transactions,
  fraudDetails,
  fraudCardDetails,
  fraudTransferDetails,
  victimAccountMembershipId,
  externalReference,
}: Pick<
  FraudReportCase,
  | "transactions"
  | "fraudDetails"
  | "fraudCardDetails"
  | "fraudTransferDetails"
  | "victimAccountMembershipId"
  | "externalReference"
>): FraudReportFormValues => ({
  transactions,
  victimAccountMembershipId: victimAccountMembershipId ?? undefined,
  reportedReason: fraudDetails?.reportedReason,
  reportedTypology: fraudDetails?.reportedTypology,
  description: fraudDetails?.description,
  discoveredAt: fraudDetails?.discoveredAt ?? undefined,
  discoveryDetails: fraudDetails?.discoveryDetails ?? undefined,
  // As the fraudster sub-step's Continue sends them, so continuing it unchanged changes no answer
  fraudsterChannels: toFilledList(fraudDetails?.fraudsterChannels).toUndefined(),
  sharedInformationWithFraudster: toFilledList(
    fraudDetails?.sharedInformationWithFraudster,
  ).toUndefined(),
  sharedInformationAnswer: getSharedInformationChoice(fraudDetails?.sharedInformationWithFraudster)
    .answer,
  // Ticked or not: Continue never sends `false` for an action, so a stored one reads as unticked
  hasFiledPoliceComplaint: fraudDetails?.hasFiledPoliceComplaint === true ? true : undefined,
  isLostOrStolen: fraudCardDetails?.isLostOrStolen ?? undefined,
  lostOrStolenNoticedAt: fraudCardDetails?.lostOrStolenNoticedAt ?? undefined,
  hasContactedMerchant: fraudCardDetails?.hasContactedMerchant === true ? true : undefined,
  hasContactedBankOrBeneficiary:
    fraudTransferDetails?.hasContactedBankOrBeneficiary === true ? true : undefined,
  externalReference: externalReference ?? undefined,
});
