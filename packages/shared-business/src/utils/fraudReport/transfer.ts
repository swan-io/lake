import type { FraudReportFormValues } from "./toInput";

export type TransferAction = "BankOrBeneficiary" | "Police";

type TransferValues = Pick<
  FraudReportFormValues,
  "hasContactedBankOrBeneficiary" | "hasFiledPoliceComplaint"
>;

export const getTransferActions = ({
  hasContactedBankOrBeneficiary,
  hasFiledPoliceComplaint,
}: TransferValues): TransferAction[] => [
  ...(hasContactedBankOrBeneficiary === true ? ["BankOrBeneficiary" as const] : []),
  ...(hasFiledPoliceComplaint === true ? ["Police" as const] : []),
];

export const toTransferValues = (actions: TransferAction[]): TransferValues => ({
  hasContactedBankOrBeneficiary: actions.includes("BankOrBeneficiary") ? true : undefined,
  hasFiledPoliceComplaint: actions.includes("Police") ? true : undefined,
});
