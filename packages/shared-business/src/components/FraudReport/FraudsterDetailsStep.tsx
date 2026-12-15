import { Dict } from "@bloodyowl/boxed";
import { LakeLabel } from "@swan-io/lake/src/components/LakeLabel";
import { MultiSelect, MultiSelectItem } from "@swan-io/lake/src/components/MultiSelect";
import { RadioGroup } from "@swan-io/lake/src/components/RadioGroup";
import { Tile } from "@swan-io/lake/src/components/Tile";
import { useForm } from "@swan-io/use-form";
import {
  getSharedInformationChoice,
  SharedInformationAnswer,
  SharedInformationItem,
  toSharedInformation,
} from "../../utils/fraudReport/fraudster";
import type { FraudsterChannel } from "../../utils/fraudReport/types";
import { t } from "../../utils/i18n";
import {
  FraudReportFooter,
  FraudReportStepProps,
  useFraudReportSmallLayout,
} from "./FraudReportLayout";

type Props = FraudReportStepProps<
  "fraudsterChannels" | "sharedInformationWithFraudster" | "sharedInformationAnswer"
> & {
  onPrevious: () => void;
  loading?: boolean;
};

export const getSharedInformationLabels = (): Record<SharedInformationItem, string> => ({
  BankDetails: t("fraudReport.fraudster.shared.BankDetails"),
  CardDetails: t("fraudReport.fraudster.shared.CardDetails"),
  VerificationCode: t("fraudReport.fraudster.shared.VerificationCode"),
  SwanPasscode: t("fraudReport.fraudster.shared.SwanPasscode"),
  PartnerPassword: t("fraudReport.fraudster.shared.PartnerPassword"),
  PersonalInformation: t("fraudReport.fraudster.shared.PersonalInformation"),
  Other: t("fraudReport.fraudster.shared.Other"),
});

export const getChannelLabels = (): Record<FraudsterChannel, string> => ({
  Application: t("fraudReport.fraudster.channel.Application"),
  Email: t("fraudReport.fraudster.channel.Email"),
  Phone: t("fraudReport.fraudster.channel.Phone"),
  Sms: t("fraudReport.fraudster.channel.Sms"),
  Website: t("fraudReport.fraudster.channel.Website"),
  Other: t("fraudReport.fraudster.channel.Other"),
});

export const FraudsterDetailsStep = ({ values, onNext, onPrevious, loading }: Props) => {
  const small = useFraudReportSmallLayout();
  const sharedInformation = getSharedInformationChoice(
    values.sharedInformationWithFraudster,
    values.sharedInformationAnswer,
  );

  const { Field, FieldsListener, submitForm } = useForm<{
    fraudsterChannels: FraudsterChannel[];
    sharedInformationAnswer: SharedInformationAnswer | undefined;
    sharedInformationItems: SharedInformationItem[];
  }>({
    fraudsterChannels: { initialValue: values.fraudsterChannels ?? [] },
    sharedInformationAnswer: { initialValue: sharedInformation.answer },
    sharedInformationItems: { initialValue: sharedInformation.items },
  });

  const channelLabels = getChannelLabels();

  const sharedLabels = getSharedInformationLabels();

  const channelItems: MultiSelectItem<FraudsterChannel>[] = Dict.entries(channelLabels).map(
    ([value, label]) => ({ label, value, group: "" }),
  );

  const sharedItems: MultiSelectItem<SharedInformationItem>[] = Dict.entries(sharedLabels).map(
    ([value, label]) => ({ label, value, group: "" }),
  );

  const answerItems: { name: string; value: SharedInformationAnswer }[] = [
    { name: t("common.yes"), value: "Yes" },
    { name: t("common.no"), value: "No" },
  ];

  const onPressNext = () =>
    submitForm({
      onSuccess: ({ fraudsterChannels, sharedInformationAnswer, sharedInformationItems }) => {
        const channels = fraudsterChannels.getOr([]);

        onNext({
          fraudsterChannels: channels.length > 0 ? channels : undefined,
          sharedInformationWithFraudster: toSharedInformation({
            answer: sharedInformationAnswer.toUndefined(),
            items: sharedInformationItems.getOr([]),
          }),
          sharedInformationAnswer: sharedInformationAnswer.toUndefined(),
        });
      },
    });

  return (
    <>
      <Tile
        title={t("fraudReport.fraudster.title")}
        description={t("fraudReport.fraudster.description")}
      >
        <Field name="fraudsterChannels">
          {({ value, onChange }) => (
            <LakeLabel
              label={t("fraudReport.fraudster.channelLabel")}
              optionalLabel={t("common.optional")}
              render={id => (
                <MultiSelect
                  id={id}
                  enableFilter={false}
                  enableGroups={false}
                  showCheckboxes={true}
                  items={channelItems}
                  values={value}
                  onValueChange={onChange}
                />
              )}
            />
          )}
        </Field>

        <Field name="sharedInformationAnswer">
          {({ value, onChange }) => (
            <LakeLabel
              type="radioGroup"
              label={t("fraudReport.fraudster.sharedLabel")}
              optionalLabel={t("common.optional")}
              render={() => (
                <RadioGroup
                  direction={small ? "column" : "row"}
                  items={answerItems}
                  value={value}
                  onValueChange={onChange}
                />
              )}
            />
          )}
        </Field>

        <FieldsListener names={["sharedInformationAnswer"]}>
          {({ sharedInformationAnswer }) =>
            sharedInformationAnswer.value === "Yes" ? (
              <Field name="sharedInformationItems">
                {({ value, onChange }) => (
                  <LakeLabel
                    label={t("fraudReport.fraudster.sharedItemsLabel")}
                    optionalLabel={t("common.optional")}
                    render={id => (
                      <MultiSelect
                        id={id}
                        enableFilter={false}
                        enableGroups={false}
                        showCheckboxes={true}
                        items={sharedItems}
                        values={value}
                        onValueChange={onChange}
                      />
                    )}
                  />
                )}
              </Field>
            ) : null
          }
        </FieldsListener>
      </Tile>

      <FraudReportFooter onPrevious={onPrevious} onNext={onPressNext} loading={loading} />
    </>
  );
};
