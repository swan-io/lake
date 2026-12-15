import { Cell, CopyableTextCell, HeaderCell, TextCell } from "@swan-io/lake/src/components/Cells";
import { LakeText } from "@swan-io/lake/src/components/LakeText";
import type { ColumnConfig } from "@swan-io/lake/src/components/PlainListView";
import { Space } from "@swan-io/lake/src/components/Space";
import { Tag } from "@swan-io/lake/src/components/Tag";
import { colors, negativeSpacings } from "@swan-io/lake/src/constants/design";
import dayjs from "dayjs";
import { ReactNode } from "react";
import { StyleSheet, View } from "react-native";
import { match } from "ts-pattern";
import { getTransactionsTotal } from "../../utils/fraudReport/transactions";
import type {
  FraudReportTransaction,
  FraudReportTransactionType,
} from "../../utils/fraudReport/types";
import { formatCurrencySymbol, formatNestedMessage, locale, t } from "../../utils/i18n";
import { useFraudReportSmallLayout } from "./FraudReportLayout";

const styles = StyleSheet.create({
  list: {
    marginHorizontal: negativeSpacings[32],
  },
  // Matches the 16 + 8px padding of PlainListView's small rows to line them up with the title
  listSmall: {
    marginHorizontal: negativeSpacings[24],
  },
  lastRow: {
    boxShadow: "none",
  },
});

export const TransactionList = ({ children }: { children: ReactNode }) => {
  const small = useFraudReportSmallLayout();

  return <View style={small ? styles.listSmall : styles.list}>{children}</View>;
};

export const getLastRowStyle =
  (transactions: FraudReportTransaction[]) => (transaction: FraudReportTransaction) =>
    transaction.id === transactions.at(-1)?.id ? styles.lastRow : null;

export const getPaymentMethodLabel = (type: FraudReportTransactionType) =>
  match(type)
    .with("CardOutDebit", () => t("fraudReport.transactions.paymentMethod.card"))
    .with("SepaCreditTransferOut", () =>
      t("fraudReport.transactions.paymentMethod.sepaCreditTransfer"),
    )
    .with("SepaInstantCreditTransferOut", () =>
      t("fraudReport.transactions.paymentMethod.sepaInstantCreditTransfer"),
    )
    .with("InternationalCreditTransferOut", () =>
      t("fraudReport.transactions.paymentMethod.internationalCreditTransfer"),
    )
    .with("InternalCreditTransferOut", () =>
      t("fraudReport.transactions.paymentMethod.internalCreditTransfer"),
    )
    .exhaustive();

export const formatTransactionDate = ({ executionDate }: FraudReportTransaction) =>
  dayjs(executionDate).format(locale.dateFormat);

export const formatTransactionAmount = ({ amount }: FraudReportTransaction) =>
  formatCurrencySymbol(Number(amount.value), amount.currency);

const highlightWith = (color: string) => (chunks: ReactNode) => (
  <LakeText variant="medium" color={color}>
    {chunks}
  </LakeText>
);

// Both dark enough for AAA contrast on a modal's background as well as on a tile.
const highlight = highlightWith(colors.current[600]);
const negativeHighlight = highlightWith(colors.negative[700]);

// The total and the count of a selection. The parent lays them out in a row or a column.
export const TransactionsTotals = ({
  transactions,
  overLimit = false,
}: {
  transactions: FraudReportTransaction[];
  // The selection holds more transactions than a report takes.
  overLimit?: boolean;
}) => {
  const total = getTransactionsTotal(transactions);

  return (
    <>
      <LakeText color={colors.gray[700]}>
        {formatNestedMessage("fraudReport.transactions.total", {
          amount: formatCurrencySymbol(total.value, total.currency),
          highlight,
        })}
      </LakeText>

      <Space width={32} height={8} />

      <LakeText color={colors.gray[700]}>
        {formatNestedMessage("fraudReport.transactions.selectedCount", {
          count: transactions.length,
          highlight: overLimit ? negativeHighlight : highlight,
        })}
      </LakeText>
    </>
  );
};

export const getTransactionColumns = <ExtraInfo,>(): ColumnConfig<
  FraudReportTransaction,
  ExtraInfo
>[] => [
  {
    id: "date",
    width: 120,
    title: t("fraudReport.transactions.date"),
    renderTitle: ({ title }) => <HeaderCell text={title} />,
    renderCell: ({ item }) => <TextCell text={formatTransactionDate(item)} />,
  },
  {
    id: "counterparty",
    width: "grow",
    title: t("fraudReport.transactions.paidTo"),
    renderTitle: ({ title }) => <HeaderCell text={title} />,
    renderCell: ({ item }) => <TextCell text={item.counterparty} />,
  },
  {
    id: "amount",
    width: 130,
    title: t("fraudReport.transactions.amount"),
    renderTitle: ({ title }) => <HeaderCell text={title} />,
    renderCell: ({ item }) => <TextCell text={formatTransactionAmount(item)} />,
  },
  {
    id: "paymentMethod",
    width: 240,
    title: t("fraudReport.transactions.paymentMethod"),
    renderTitle: ({ title }) => <HeaderCell text={title} />,
    renderCell: ({ item }) => (
      <Cell>
        <Tag color="gray">{getPaymentMethodLabel(item.type)}</Tag>
      </Cell>
    ),
  },
  {
    id: "transactionId",
    width: "grow",
    title: t("fraudReport.transactions.transactionId"),
    renderTitle: ({ title }) => <HeaderCell text={title} />,
    renderCell: ({ item }) => (
      <CopyableTextCell
        text={item.id}
        copyWording={t("copyButton.copyTooltip")}
        copiedWording={t("copyButton.copiedTooltip")}
      />
    ),
  },
];

export const getTransactionSmallColumns = <ExtraInfo,>(): ColumnConfig<
  FraudReportTransaction,
  ExtraInfo
>[] => [
  {
    id: "summary",
    width: "grow",
    title: "",
    renderTitle: () => null,
    renderCell: ({ item }) => (
      <Cell direction="column">
        <LakeText numberOfLines={1} color={colors.gray[700]}>
          {item.counterparty}
        </LakeText>

        <LakeText variant="medium" color={colors.gray[900]}>
          {formatTransactionAmount(item)}
        </LakeText>
      </Cell>
    ),
  },
];
