import { Box } from "@swan-io/lake/src/components/Box";
import { Cell } from "@swan-io/lake/src/components/Cells";
import { EmptyView } from "@swan-io/lake/src/components/EmptyView";
import { Icon, type IconName } from "@swan-io/lake/src/components/Icon";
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
import {
  backgroundColor,
  colors,
  negativeSpacings,
  spacings,
} from "@swan-io/lake/src/constants/design";
import { isNotNullish } from "@swan-io/lake/src/utils/nullish";
import dayjs from "dayjs";
import { Fragment, ReactElement } from "react";
import { StyleSheet, View } from "react-native";
import { match } from "ts-pattern";
import type { FraudReportDocument } from "../../utils/fraudReport/documents";
import { getSharedInformationChoice } from "../../utils/fraudReport/fraudster";
import {
  type FraudReportInformedParty,
  type FraudReportReviewField,
  getInformedParties,
  getLabelsInOrder,
  getReviewFields,
  isReviewFieldAnswered,
} from "../../utils/fraudReport/review";
import { type FraudReportFormValues, toFilled } from "../../utils/fraudReport/toInput";
import type { FraudReportTransaction } from "../../utils/fraudReport/types";
import { locale, t } from "../../utils/i18n";
import { FileTile } from "../FileTile";
import { FraudReportFooter, useFraudReportSmallLayout } from "./FraudReportLayout";
import { getChannelLabels, getSharedInformationLabels } from "./FraudsterDetailsStep";
import { getTypologyLabels } from "./IncidentStep";
import {
  getLastRowStyle,
  getTransactionColumns,
  getTransactionSmallColumns,
  TransactionList,
} from "./TransactionRows";

const styles = StyleSheet.create({
  half: {
    flexBasis: 0,
    flexGrow: 1,
  },
  cell: {
    flexGrow: 1,
  },
  tags: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: negativeSpacings[8],
  },
  tag: {
    marginRight: spacings[8],
    marginBottom: spacings[8],
    maxWidth: "100%",
  },
  tagContent: {
    flexShrink: 1,
    height: "auto",
    minHeight: spacings[24],
    paddingVertical: 1,
  },
  noAnswer: {
    fontStyle: "italic",
  },
});

type Props = {
  values: FraudReportFormValues;
  victimName?: string;
  documents: FraudReportDocument[];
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

type ReviewField = {
  label: string;
  value: string | string[];
  icon?: IconName;
  answered?: boolean;
};

const getField = (field: FraudReportReviewField, values: FraudReportFormValues): ReviewField =>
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
      icon: "calendar-ltr-regular",
    }))
    .with("fraudsterChannels", () => ({
      label: t("fraudReport.review.fraudsterChannels"),
      value: getLabelsInOrder(getChannelLabels(), values.fraudsterChannels ?? []),
    }))
    .with("sharedInformation", () => ({
      label: t("fraudReport.review.sharedInformation"),
      value: getLabelsInOrder(
        getSharedInformationLabels(),
        getSharedInformationChoice(
          values.sharedInformationWithFraudster,
          values.sharedInformationAnswer,
        ).items,
      ),
    }))
    .with("isLostOrStolen", () => ({
      label: t("fraudReport.review.isLostOrStolen"),
      value: yesNo(values.isLostOrStolen),
    }))
    .with("lostOrStolenNoticedAt", () => ({
      label: t("fraudReport.review.lostOrStolenNoticedAt"),
      value: formatDate(values.lostOrStolenNoticedAt),
      icon: "calendar-ltr-regular",
    }))
    .with("sharedAnswer", () => ({
      label: t("fraudReport.review.sharedAnswer"),
      value: yesNo(
        getSharedInformationChoice(
          values.sharedInformationWithFraudster,
          values.sharedInformationAnswer,
        ).answer === "Yes",
      ),
    }))
    .with("informedParties", () => ({
      label: t("fraudReport.review.informedParties"),
      value: getInformedParties(values).map(getInformedPartyLabel),
    }))
    .exhaustive();

const FieldValue = ({ value, icon, answered = true }: Omit<ReviewField, "label">) =>
  !answered ? (
    <LakeText style={styles.noAnswer}>{t("fraudReport.review.noAnswer")}</LakeText>
  ) : typeof value !== "string" ? (
    <View style={styles.tags}>
      {value.map(item => (
        <View key={item} style={styles.tag}>
          <Tag color="gray" style={styles.tagContent}>
            <LakeText variant="smallMedium" color={colors.gray.primary}>
              {item}
            </LakeText>
          </Tag>
        </View>
      ))}
    </View>
  ) : icon === undefined ? (
    <LakeText color={colors.gray[900]}>{value}</LakeText>
  ) : (
    <Box direction="row" alignItems="center">
      <Icon name={icon} size={16} color={colors.gray[900]} />
      <Space width={8} />
      <LakeText color={colors.gray[900]}>{value}</LakeText>
    </Box>
  );

const Field = ({ label, ...field }: ReviewField) => (
  <LakeLabel type="view" label={label} render={() => <FieldValue {...field} />} />
);

const ReviewCell = ({ last, ...field }: ReviewField & { last: boolean }) => (
  <>
    <View style={styles.cell}>
      <Field {...field} />
    </View>

    {last ? null : <Separator horizontal={false} space={8} />}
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
  documents,
  onSubmit,
  onPrevious,
  loading,
  renderTransactionLink,
}: Props) => {
  const small = useFraudReportSmallLayout();

  const fields: ReviewField[] = [
    ...toFilled(victimName)
      .map(value => [
        { label: t("fraudReport.review.victim"), value, icon: "person-regular" as const },
      ])
      .getOr([]),
    ...getReviewFields(values).map(field => ({
      ...getField(field, values),
      answered: isReviewFieldAnswered(field, values),
    })),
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
      <Tile>
        <LakeHeading level={2} variant="h3">
          {t("fraudReport.review.title")}
        </LakeHeading>

        <Space height={4} />
        <LakeText variant="smallRegular">{t("fraudReport.review.description")}</LakeText>
        <Space height={24} />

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

            {rows.map(([first, second], index) => {
              const last = index === rows.length - 1;

              return (
                <Box key={first?.label} direction="row">
                  <View style={styles.half}>
                    {first ? <ReviewCell {...first} last={last} /> : null}
                  </View>

                  <Space width={24} />

                  <View style={styles.half}>
                    {second ? <ReviewCell {...second} last={last} /> : null}
                  </View>
                </Box>
              );
            })}
          </>
        )}
      </Tile>

      <Space height={24} />

      <Tile
        collapsible={true}
        defaultExpanded={false}
        title={
          <>
            {t("fraudReport.transactions.listTitle")}
            <Space width={8} />
            <Tag color="gray">{String(values.transactions.length)}</Tag>
          </>
        }
      >
        <TransactionList>
          <PlainListView
            data={values.transactions}
            keyExtractor={({ id }) => id}
            rowStyle={getLastRowStyle(values.transactions)}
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
        </TransactionList>
      </Tile>

      <Space height={24} />

      <Tile
        collapsible={true}
        defaultExpanded={false}
        title={
          <>
            {t("fraudReport.review.documentsTitle")}
            <Space width={8} />
            <Tag color="gray">{String(documents.length)}</Tag>
          </>
        }
      >
        {documents.length === 0 ? (
          <EmptyView
            icon="lake-inbox-empty"
            borderedIcon={true}
            title={t("fraudReport.review.noDocuments")}
          />
        ) : (
          documents.map(({ file }, index) => (
            <Fragment key={file.id}>
              {index > 0 ? <Space height={12} /> : null}
              <FileTile file={file} />
            </Fragment>
          ))
        )}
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
