import { LakeLabel } from "@swan-io/lake/src/components/LakeLabel";
import { MultiSelect, MultiSelectItem } from "@swan-io/lake/src/components/MultiSelect";
import { Tile } from "@swan-io/lake/src/components/Tile";
import { useForm } from "@swan-io/use-form";
import {
  getTransferActions,
  TransferAction,
  toTransferValues,
} from "../../utils/fraudReport/transfer";
import { t } from "../../utils/i18n";
import { FraudReportFooter, FraudReportStepProps } from "./FraudReportLayout";

type Props = FraudReportStepProps<"hasContactedBankOrBeneficiary" | "hasFiledPoliceComplaint"> & {
  onPrevious: () => void;
  loading?: boolean;
};

export const TransferDetailsStep = ({ values, onNext, onPrevious, loading }: Props) => {
  const { Field, submitForm } = useForm<{ actions: TransferAction[] }>({
    actions: { initialValue: getTransferActions(values) },
  });

  const actionItems: MultiSelectItem<TransferAction>[] = [
    {
      label: t("fraudReport.transfer.action.bankOrBeneficiary"),
      value: "BankOrBeneficiary",
      group: "",
    },
    { label: t("fraudReport.transfer.action.police"), value: "Police", group: "" },
  ];

  const onPressNext = () =>
    submitForm({
      onSuccess: ({ actions }) => onNext(toTransferValues(actions.getOr([]))),
    });

  return (
    <>
      <Tile title={t("fraudReport.transfer.actionsTitle")}>
        <Field name="actions">
          {({ value, onChange }) => (
            <LakeLabel
              label={t("fraudReport.transfer.actionsLabel")}
              optionalLabel={t("common.optional")}
              render={id => (
                <MultiSelect
                  id={id}
                  enableFilter={false}
                  enableGroups={false}
                  showCheckboxes={true}
                  placeholder={t("fraudReport.transfer.actionsPlaceholder")}
                  items={actionItems}
                  values={value}
                  onValueChange={onChange}
                />
              )}
            />
          )}
        </Field>
      </Tile>

      <FraudReportFooter onPrevious={onPrevious} onNext={onPressNext} loading={loading} />
    </>
  );
};
