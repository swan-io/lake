import { match } from "ts-pattern";
import { t, translateError } from "../i18n";
import type { FraudReportApiError } from "./api";
import { MAX_TRANSACTIONS } from "./transactions";
import type { FraudReportRejection } from "./types";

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

// The message for an error the flow exposes: the rejection's own, or the generic error
export const getFlowErrorMessage = (error: FraudReportApiError<FraudReportRejection>) =>
  match(error)
    .with(
      {
        kind: "rejection",
        rejection: { __typename: "DisputeCaseTransactionsLimitExceededRejection" },
      },
      ({ rejection }) => getTransactionsLimitMessage({ max: rejection.maxTransactionCount }),
    )
    .with({ kind: "rejection" }, ({ rejection }) => translateError(rejection))
    .with({ kind: "error" }, () => t("error.generic"))
    .exhaustive();
