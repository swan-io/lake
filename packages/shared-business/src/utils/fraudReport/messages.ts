import { t } from "../i18n";
import { MAX_TRANSACTIONS } from "./transactions";

// The message for a selection over the limit. With `toRemove`, it also says how many
// transactions to remove. For the API's rejection, pass its `maxTransactionCount` as `max`.
export const getTransactionsLimitMessage = ({
  max = MAX_TRANSACTIONS,
  toRemove,
}: {
  max?: number;
  toRemove?: number;
} = {}) =>
  toRemove == null || toRemove <= 0
    ? t("fraudReport.transactions.limit", { max })
    : t("fraudReport.picker.limitExceeded", { max, count: toRemove });
