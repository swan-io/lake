import { Option } from "@bloodyowl/boxed";
import { match, P } from "ts-pattern";
import { t, translateError } from "../i18n";
import type { FraudReportApiError } from "./api";
import { MAX_TRANSACTIONS } from "./transactions";
import type { FraudReportRejection, FraudReportTransaction } from "./types";

export type FraudReportCall = "Save" | "Submit" | "Cancel";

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

// The message for an error the flow exposes: the rejection's own, the save error, or the generic error
export const getFlowErrorMessage = (
  error: FraudReportApiError<FraudReportRejection>,
  call?: FraudReportCall,
) =>
  match(error)
    .with(
      {
        kind: "rejection",
        rejection: { __typename: "DisputeCaseTransactionsLimitExceededRejection" },
      },
      ({ rejection }) => getTransactionsLimitMessage({ max: rejection.maxTransactionCount }),
    )
    .with({ kind: "rejection" }, ({ rejection }) => translateError(rejection))
    .with({ kind: "error" }, () =>
      call === "Save" ? t("fraudReport.saveError") : t("error.generic"),
    )
    .exhaustive();

export const getSentBackDetails = (
  error: FraudReportApiError<FraudReportRejection>,
  selected: FraudReportTransaction[],
): Option<{ description: string; transactions: FraudReportTransaction[] }> =>
  match(error)
    .with(
      {
        kind: "rejection",
        rejection: {
          __typename: P.union(
            "DisputeCaseTransactionsAlreadyReportedRejection",
            "DisputeCaseTransactionsOutsideReportingWindowRejection",
            "DisputeCaseTransactionsNotReportableRejection",
          ),
        },
      },
      ({ rejection }) => {
        const ids = new Set(rejection.transactions.map(({ transactionId }) => transactionId));
        const transactions = selected.filter(({ id }) => ids.has(id));

        if (transactions.length === 0) {
          return Option.None();
        }

        return Option.Some({
          description: match(rejection.__typename)
            .with("DisputeCaseTransactionsAlreadyReportedRejection", () =>
              t("fraudReport.transactions.sentBack.alreadyReported", {
                count: transactions.length,
              }),
            )
            .with("DisputeCaseTransactionsOutsideReportingWindowRejection", () =>
              t("fraudReport.transactions.sentBack.outsideReportingWindow"),
            )
            .with("DisputeCaseTransactionsNotReportableRejection", () =>
              t("fraudReport.transactions.sentBack.notReportable"),
            )
            .exhaustive(),
          transactions,
        });
      },
    )
    .otherwise(() => Option.None());
