import { Box } from "@swan-io/lake/src/components/Box";
import { Cell } from "@swan-io/lake/src/components/Cells";
import { Icon } from "@swan-io/lake/src/components/Icon";
import { LakeHeading } from "@swan-io/lake/src/components/LakeHeading";
import { LakeLabel } from "@swan-io/lake/src/components/LakeLabel";
import { LakeText } from "@swan-io/lake/src/components/LakeText";
import {
  ColumnConfig,
  LinkConfig,
  PlainListView,
} from "@swan-io/lake/src/components/PlainListView";
import { ReadOnlyFieldList } from "@swan-io/lake/src/components/ReadOnlyFieldList";
import { Separator } from "@swan-io/lake/src/components/Separator";
import { Space } from "@swan-io/lake/src/components/Space";
import { Tag } from "@swan-io/lake/src/components/Tag";
import { Tile } from "@swan-io/lake/src/components/Tile";
import { backgroundColor, colors, negativeSpacings } from "@swan-io/lake/src/constants/design";
import { isNotNullish } from "@swan-io/lake/src/utils/nullish";
import dayjs from "dayjs";
import { ReactElement } from "react";
import { StyleSheet, View } from "react-native";
import { match } from "ts-pattern";
import { getSharedInformationChoice } from "../../utils/fraudReport/fraudster";
import {
  type FraudReportInformedParty,
  type FraudReportReviewField,
  getInformedParties,
  getReviewFields,
} from "../../utils/fraudReport/review";
import { type FraudReportFormValues, toFilled } from "../../utils/fraudReport/toInput";
import type { FraudReportTransaction } from "../../utils/fraudReport/types";
import { locale, t } from "../../utils/i18n";
import { FraudReportFooter, useFraudReportSmallLayout } from "./FraudReportLayout";
import { getChannelLabels, getSharedInformationLabels } from "./FraudsterDetailsStep";
import { getTypologyLabels } from "./IncidentStep";
import { getTransactionColumns, getTransactionSmallColumns } from "./TransactionRows";

const styles = StyleSheet.create({
  half: {
    flexBasis: 0,
    flexGrow: 1,
  },
  list: {
    marginHorizontal: negativeSpacings[32],
  },
  listSmall: {
    marginHorizontal: negativeSpacings[24],
  },
});

type Props = {
  values: FraudReportFormValues;
  victimName?: string;
  onSubmit: () => void;
  onPrevious: () => void;
  loading?: boolean;
  renderTransactionLink?: (transaction: FraudReportTransaction) => ReactElement;
};

const formatDate = (date: string | undefined) =>
  date === undefined ? "" : dayjs(date).format(locale.dateFormat);

const yesNo = (value: boolean | undefined) => (value === true ? t("common.yes") : t("common.no"));

const getInformedPartyLabel = (party: FraudReportInformedParty) =>
  match(party)
    .with("Merchant", () => t("fraudReport.card.action.merchant"))
    .with("BankOrBeneficiary", () => t("fraudReport.transfer.action.bankOrBeneficiary"))
    .with("Police", () => t("fraudReport.card.action.police"))
    .exhaustive();

const getField = (
  field: FraudReportReviewField,
  values: FraudReportFormValues,
): { label: string; value: string } =>
  match(field)
    .with("reportedReason", () => ({
      label: t("fraudReport.review.reportedReason"),
      value: yesNo(values.reportedReason === "Manipulated"),
    }))
    .with("reportedTypology", () => ({
      label: t("fraudReport.incident.typologyLabel"),
      value:
        values.reportedTypology === undefined ? "" : getTypologyLabels()[values.reportedTypology],
    }))
    .with("discoveredAt", () => ({
      label: t("fraudReport.review.discoveredAt"),
      value: formatDate(values.discoveredAt),
    }))
    .with("fraudsterChannels", () => ({
      label: t("fraudReport.review.fraudsterChannels"),
      value: (values.fraudsterChannels ?? []).map(item => getChannelLabels()[item]).join(", "),
    }))
    .with("sharedInformation", () => ({
      label: t("fraudReport.review.sharedInformation"),
      value: getSharedInformationChoice(values.sharedInformationWithFraudster)
        .items.map(item => getSharedInformationLabels()[item])
        .join(", "),
    }))
    .with("isLostOrStolen", () => ({
      label: t("fraudReport.review.isLostOrStolen"),
      value: yesNo(values.isLostOrStolen),
    }))
    .with("lostOrStolenNoticedAt", () => ({
      label: t("fraudReport.review.lostOrStolenNoticedAt"),
      value: formatDate(values.lostOrStolenNoticedAt),
    }))
    .with("sharedAnswer", () => ({
      label: t("fraudReport.review.sharedAnswer"),
      value: yesNo(
        getSharedInformationChoice(values.sharedInformationWithFraudster).answer === "Yes",
      ),
    }))
    .with("informedParties", () => ({
      label: t("fraudReport.review.informedParties"),
      value: getInformedParties(values).map(getInformedPartyLabel).join(", "),
    }))
    .exhaustive();

const Field = ({ label, value }: { label: string; value: string }) => (
  <LakeLabel
    type="view"
    label={label}
    render={() => <LakeText color={colors.gray[900]}>{value}</LakeText>}
  />
);

const ReviewCell = (field: { label: string; value: string }) => (
  <>
    <Field {...field} />
    <Separator horizontal={false} space={8} />
  </>
);

type ExtraInfo = undefined;

const linkColumn: ColumnConfig<FraudReportTransaction, ExtraInfo> = {
  id: "link",
  width: 48,
  title: "",
  renderTitle: () => null,
  renderCell: () => (
    <Cell align="right">
      <Icon name="arrow-right-filled" size={16} color={colors.gray[500]} />
    </Cell>
  ),
};

export const ReviewStep = ({
  values,
  victimName,
  onSubmit,
  onPrevious,
  loading,
  renderTransactionLink,
}: Props) => {
  const small = useFraudReportSmallLayout();

  const fields = [
    ...toFilled(victimName)
      .map(value => [{ label: t("fraudReport.review.victim"), value }])
      .getOr([]),
    ...getReviewFields(values).map(field => getField(field, values)),
  ];

  const description = (
    <Field label={t("fraudReport.incident.whatHappenedLabel")} value={values.description ?? ""} />
  );

  const rows = Array.from({ length: Math.ceil(fields.length / 2) }, (_, index) =>
    fields.slice(index * 2, index * 2 + 2),
  );

  const withLink = isNotNullish(renderTransactionLink);

  return (
    <>
      <LakeHeading level={2} variant="h4">
        {t("fraudReport.review.title")}
      </LakeHeading>

      <Space height={4} />
      <LakeText variant="smallRegular">{t("fraudReport.review.description")}</LakeText>
      <Space height={small ? 24 : 32} />

      <Tile title={t("fraudReport.review.answersTitle")}>
        {small ? (
          <ReadOnlyFieldList>
            {description}

            {fields.map(field => (
              <Field key={field.label} {...field} />
            ))}
          </ReadOnlyFieldList>
        ) : (
          <>
            {description}

            <Separator horizontal={false} space={8} />

            {rows.map(([first, second]) => (
              <Box key={first?.label} direction="row">
                <View style={styles.half}>{first ? <ReviewCell {...first} /> : null}</View>

                <Space width={24} />

                <View style={styles.half}>{second ? <ReviewCell {...second} /> : null}</View>
              </Box>
            ))}
          </>
        )}
      </Tile>

      <Space height={24} />

      <Tile
        collapsible={true}
        title={
          <>
            {t("fraudReport.transactions.listTitle")}
            <Space width={8} />
            <Tag color="gray">{String(values.transactions.length)}</Tag>
          </>
        }
      >
        <View style={small ? styles.listSmall : styles.list}>
          <PlainListView
            data={values.transactions}
            keyExtractor={({ id }) => id}
            extraInfo={undefined}
            columns={[...getTransactionColumns<ExtraInfo>(), ...(withLink ? [linkColumn] : [])]}
            smallColumns={[
              ...getTransactionSmallColumns<ExtraInfo>(),
              ...(withLink ? [linkColumn] : []),
            ]}
            getRowLink={
              withLink
                ? ({ item }: LinkConfig<FraudReportTransaction, ExtraInfo>) =>
                    renderTransactionLink(item)
                : undefined
            }
            breakpoint={small ? Number.POSITIVE_INFINITY : 0}
            withoutScroll={true}
            headerHeight={48}
            rowHeight={small ? 72 : 56}
            groupHeaderHeight={48}
            headerBackgroundColor={backgroundColor.accented}
          />
        </View>
      </Tile>

      <FraudReportFooter
        onPrevious={onPrevious}
        onNext={onSubmit}
        loading={loading}
        nextLabel={t("fraudReport.review.submit")}
      />
    </>
  );
};
