import { LakeText } from "@swan-io/lake/src/components/LakeText";
import { Space } from "@swan-io/lake/src/components/Space";
import { colors } from "@swan-io/lake/src/constants/design";
import dayjs from "dayjs";
import { ReactNode } from "react";
import { match } from "ts-pattern";
import { getTransactionsTotal } from "../../utils/fraudReport/transactions";
import type {
  FraudReportTransaction,
  FraudReportTransactionType,
} from "../../utils/fraudReport/types";
import { formatCurrencySymbol, formatNestedMessage, locale, t } from "../../utils/i18n";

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
