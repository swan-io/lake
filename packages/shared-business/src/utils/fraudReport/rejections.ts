import { Array, Option } from "@bloodyowl/boxed";
import { match, P } from "ts-pattern";
import type { FraudReportLayoutStep } from "./stepper";
import {
  type DisputeCaseFieldPath,
  type FraudReportDetailsStep,
  type FraudReportRejection,
  fraudReportDetailsSteps,
} from "./types";

type FixingStep = Exclude<FraudReportLayoutStep, "Submitted" | "Documents" | "Review">;

export type FraudReportRejectionStep = FixingStep | "Submitted" | "Rejected";

export type FraudReportRejectionContext = {
  // The Details sub-steps the user's flow goes through
  detailsSteps: readonly FraudReportDetailsStep[];
  selectedTransactionIds: readonly string[];
  // False when the user can only name themselves: the victim step can't fix a victim rejection
  canReportForOthers: boolean;
};

const fixingSteps: FixingStep[] = [
  "Victim",
  "Transactions",
  "Incident",
  ...fraudReportDetailsSteps,
];

// A sub-step missing from the flow is fixed where the choice that adds it is made
const getDetailsStep = (
  step: FraudReportDetailsStep,
  { detailsSteps }: FraudReportRejectionContext,
): FixingStep =>
  detailsSteps.includes(step)
    ? step
    : match(step)
        .returnType<FixingStep>()
        .with("Fraudster", () => "Incident")
        .with("Card", "Transfer", () => "Transactions")
        .exhaustive();

// Only fields with an input in the form map to a step: going back can't fix the others
const getFieldStep = (
  { path }: DisputeCaseFieldPath,
  context: FraudReportRejectionContext,
): Option<FixingStep> =>
  match(path)
    .returnType<Option<FixingStep>>()
    .with(["victimAccountMembershipId"], () => Option.Some("Victim"))
    .with(["transactionIds"], () => Option.Some("Transactions"))
    .with(["fraudDetails", P.union("fraudsterChannels", "sharedInformationWithFraudster")], () =>
      Option.Some(getDetailsStep("Fraudster", context)),
    )
    .with(
      ["fraudDetails"],
      [
        "fraudDetails",
        P.union(
          "reportedReason",
          "reportedTypology",
          "description",
          "discoveredAt",
          "discoveryDetails",
        ),
      ],
      () => Option.Some("Incident"),
    )
    .with(
      ["fraudCardDetails"],
      ["fraudCardDetails", P.union("isLostOrStolen", "lostOrStolenNoticedAt")],
      () => Option.Some(getDetailsStep("Card", context)),
    )
    .otherwise(() => Option.None());

const getEarliestStep = (
  fields: DisputeCaseFieldPath[],
  context: FraudReportRejectionContext,
): FraudReportRejectionStep => {
  const steps = Array.filterMap(fields, field => getFieldStep(field, context));
  return fixingSteps.find(step => steps.includes(step)) ?? "Rejected";
};

const canRemoveFromSelection = (
  transactions: { transactionId: string }[],
  { selectedTransactionIds }: FraudReportRejectionContext,
) => {
  const ids = new Set(transactions.map(({ transactionId }) => transactionId));

  return (
    selectedTransactionIds.some(id => ids.has(id)) &&
    selectedTransactionIds.some(id => !ids.has(id))
  );
};

export const getRejectionStep = (
  rejection: FraudReportRejection,
  context: FraudReportRejectionContext,
): FraudReportRejectionStep =>
  match(rejection)
    .returnType<FraudReportRejectionStep>()
    .with({ __typename: "AccountMembershipNotFoundRejection" }, () =>
      context.canReportForOthers ? "Victim" : "Rejected",
    )
    .with(
      {
        __typename: P.union(
          "DisputeCaseTransactionsNotFoundRejection",
          "DisputeCaseTransactionsNotReportableRejection",
          "DisputeCaseTransactionsLimitExceededRejection",
          "DisputeCaseMultipleAccountsRejection",
          "DisputeCaseMultipleCardHoldersRejection",
          // Details that don't apply come from the selection: changing it is the fix
          "DisputeCaseDetailsNotApplicableRejection",
        ),
      },
      () => "Transactions",
    )
    .with({ __typename: "DisputeCaseIncompleteRejection" }, ({ missingFields }) =>
      getEarliestStep(missingFields, context),
    )
    // Submitted elsewhere (another tab, an operator): the report reached Swan
    .with(
      { __typename: "DisputeCaseWrongStatusRejection", currentStatus: "Submitted" },
      () => "Submitted",
    )
    .with(
      {
        __typename: P.union(
          "DisputeCaseTransactionsAlreadyReportedRejection",
          "DisputeCaseTransactionsOutsideReportingWindowRejection",
        ),
        transactions: P.when(transactions => canRemoveFromSelection(transactions, context)),
      },
      () => "Transactions",
    )
    .with(
      {
        __typename: P.union(
          "DisputeCaseTransactionsAlreadyReportedRejection",
          "DisputeCaseTransactionsOutsideReportingWindowRejection",
          "DisputeCaseWrongStatusRejection",
          "DisputeCaseNotFoundRejection",
        ),
      },
      () => "Rejected",
    )
    .exhaustive();
