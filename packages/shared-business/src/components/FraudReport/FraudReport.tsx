import { Option } from "@bloodyowl/boxed";
import { BulletList } from "@swan-io/lake/src/components/BulletList";
import { LakeAlert } from "@swan-io/lake/src/components/LakeAlert";
import { LakeButton } from "@swan-io/lake/src/components/LakeButton";
import { Space } from "@swan-io/lake/src/components/Space";
import { colors } from "@swan-io/lake/src/constants/design";
import { useBoolean } from "@swan-io/lake/src/hooks/useBoolean";
import { ReactElement, ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";
import { View } from "react-native";
import { match } from "ts-pattern";
import { FraudReportFlowStep, useFraudReportFlow } from "../../hooks/useFraudReportFlow";
import type { FraudReportApi } from "../../utils/fraudReport/api";
import type { FraudReportDocument } from "../../utils/fraudReport/documents";
import {
  getReportPosition,
  listenToReportTraversals,
  pushReportUrl,
  replaceReportUrl,
  setReportPosition,
} from "../../utils/fraudReport/history";
import { getFlowErrorMessage, getSentBackDetails } from "../../utils/fraudReport/messages";
import { getCaseRail } from "../../utils/fraudReport/rail";
import { getFraudReportUrlStep, parseFraudReportUrlStep } from "../../utils/fraudReport/routing";
import type { FraudReportTransaction } from "../../utils/fraudReport/types";
import type { FraudReportAccountMembership } from "../../utils/fraudReport/victim";
import { t } from "../../utils/i18n";
import { CardDetailsStep } from "./CardDetailsStep";
import { DocumentsStep } from "./DocumentsStep";
import { FraudReportLayout, useFraudReportSmallLayout } from "./FraudReportLayout";
import { FraudsterDetailsStep } from "./FraudsterDetailsStep";
import { IncidentStep } from "./IncidentStep";
import { IntroStep } from "./IntroStep";
import { OpeningPage } from "./OpeningPage";
import { RejectedStep } from "./RejectedStep";
import { ReviewStep } from "./ReviewStep";
import { SubmittedStep } from "./SubmittedStep";
import {
  formatTransactionAmount,
  formatTransactionDate,
  getPaymentMethodLabel,
} from "./TransactionRows";
import { FraudReportTransactionPickerProps, TransactionsStep } from "./TransactionsStep";
import { TransferDetailsStep } from "./TransferDetailsStep";
import { VictimStep } from "./VictimStep";

export type FraudReportFlow = ReturnType<typeof useFraudReportFlow>;

export type FraudReportStepUrl = {
  // The step's segment in the app's URL, as its route reads it: undefined on the intro
  urlStep: string | undefined;
  // The case ID in the app's URL, as its route reads it: undefined until the first save
  disputeCaseId: string | undefined;
  // The app's URL for a step's segment and a case ID
  getStepUrl: (urlStep: string | undefined, disputeCaseId: string | undefined) => string;
};

type Props = {
  // From `useFraudReportFlow`, called by the app: its page and the intro's Cancel close the report with `flow.cancel`
  flow: FraudReportFlow;
  api: Pick<FraudReportApi, "generateUpload" | "uploadFile" | "removeFile">;
  accountMemberships: FraudReportAccountMembership[];
  accountMembershipsLoadFailed?: boolean;
  onRetryAccountMemberships?: () => void;
  // None for an operator
  currentAccountMembership: Option<FraudReportAccountMembership>;
  renderPicker: (props: FraudReportTransactionPickerProps) => ReactNode;
  renderTransactionLink?: (transaction: FraudReportTransaction) => ReactElement;
  // Keeps the step in the app's URL. Without it, the step lives only in the flow. Unmount
  // `FraudReport` and the component calling `useFraudReportFlow` once the app's URL leaves the
  // report: an undefined `urlStep` reads as the intro, which a flow past it refuses
  stepUrl?: FraudReportStepUrl;
};

type StoredDocuments = { collectionId: string; documents: FraudReportDocument[] };

const ErrorAlert = ({
  message,
  details,
}: {
  message: string;
  details: ReturnType<typeof getSentBackDetails>;
}) => {
  const small = useFraudReportSmallLayout();
  const [open, { toggle }] = useBoolean(true);

  return (
    <View role="alert">
      <LakeAlert
        variant={details.isSome() ? "warning" : "error"}
        title={message}
        subtitle={open ? details.map(({ description }) => description).toUndefined() : undefined}
        callToAction={
          details.isSome() ? (
            <LakeButton
              mode="tertiary"
              size="small"
              color="warning"
              icon={open ? "chevron-up-filled" : "chevron-down-filled"}
              ariaLabel={
                open
                  ? t("fraudReport.transactions.sentBack.showLess")
                  : t("fraudReport.transactions.sentBack.showMore")
              }
              ariaExpanded={open}
              onPress={toggle}
            />
          ) : undefined
        }
      >
        {details
          .filter(() => open)
          .map(({ transactions }) => (
            <BulletList
              color={colors.warning[700]}
              items={transactions.map(transaction =>
                [
                  formatTransactionDate(transaction),
                  transaction.counterparty,
                  formatTransactionAmount(transaction),
                  getPaymentMethodLabel(transaction.type),
                ].join(" · "),
              )}
            />
          ))
          .toNull()}
      </LakeAlert>

      <Space height={small ? 16 : 24} />
    </View>
  );
};

// Moves the focus to the step's heading, so a screen reader says which step the user is on.
// When an error shows, to the error first: it comes before the heading. While a saved link's case
// is read, to the loading view.
const focusStep = (container: View | null) => {
  const element = container as unknown as HTMLElement | null;
  const target =
    element?.querySelector<HTMLElement>('[role="alert"], [role="heading"], [role="progressbar"]') ??
    element;

  if (target == null) {
    return;
  }

  if (!target.hasAttribute("tabindex")) {
    target.setAttribute("tabindex", "-1");
  }

  target.focus();
};

// Moves the flow to the URL's step when the report has reached it, or puts the flow's step back
const followUrl = (flow: FraudReportFlow, stepUrl: FraudReportStepUrl) => {
  const target = parseFraudReportUrlStep(stepUrl.urlStep);
  const disputeCaseId = flow.disputeCaseId.toUndefined();

  // The flow keeps its case: an entry from before the first save, or another case's ID,
  // gets the flow's back
  const putCaseBack = (step: FraudReportFlowStep) => {
    if (stepUrl.disputeCaseId !== disputeCaseId) {
      replaceReportUrl(stepUrl.getStepUrl(getFraudReportUrlStep(step), disputeCaseId));
    }
  };

  if (target.toUndefined() === flow.step) {
    putCaseBack(flow.step);
    return;
  }

  const putStepBack = () =>
    replaceReportUrl(stepUrl.getStepUrl(getFraudReportUrlStep(flow.step), disputeCaseId));

  if (flow.step === "Submitted" || flow.step === "Rejected") {
    // Leaves on Back, as the close button does: there's no step to go back to. While
    // "Try again" runs, the user can't leave yet
    if (flow.saving) {
      putStepBack();
    } else {
      flow.cancel();
    }
    return;
  }

  target.filter(flow.goTo).match({
    Some: putCaseBack,
    None: putStepBack,
  });
};

// Copies the flow's step and case to the app's URL, and moves the flow when the URL changes
const useStepUrl = (flow: FraudReportFlow, stepUrl: FraudReportStepUrl | undefined) => {
  const flowRef = useRef(flow);
  const stepUrlRef = useRef(stepUrl);
  const previousStep = useRef(flow.step);
  const wasOpening = useRef(flow.isOpening);
  // True from when the flow leaves to the intro until it moves to a step: the app's onExit owns
  // the URL meanwhile
  const left = useRef(false);
  // The current entry's position in the report
  const position = useRef<number | undefined>(undefined);
  const { step, movedBy, isOpening } = flow;
  const urlStep = stepUrl?.urlStep;
  const urlCaseId = stepUrl?.disputeCaseId;
  const previousUrl = useRef({ urlStep, urlCaseId });

  useLayoutEffect(() => {
    flowRef.current = flow;
    stepUrlRef.current = stepUrl;
  });

  const hasStepUrl = stepUrl != null;
  useEffect(() => (hasStepUrl ? listenToReportTraversals() : undefined), [hasStepUrl]);

  useEffect(() => {
    const from = previousStep.current;
    previousStep.current = step;
    left.current = step === "Intro" && (left.current || from !== "Intro");
    const current = stepUrlRef.current;
    const target = getFraudReportUrlStep(step);
    const disputeCaseId = flowRef.current.disputeCaseId.toUndefined();

    // The flow reaches the intro only by leaving: the app's onExit owns the URL then. A saved
    // link's report that just opened follows the URL instead, which Back may have moved: this
    // effect must run before the `[isOpening]` one below, which resets `wasOpening`
    if (
      current == null ||
      from === step ||
      step === "Intro" ||
      wasOpening.current ||
      (target === current.urlStep && disputeCaseId === current.disputeCaseId)
    ) {
      return;
    }

    const url = current.getStepUrl(target, disputeCaseId);

    // The intro and the rejected screen keep no entry: Back would only land on a refused step,
    // and Back from the first step leaves the report
    if (movedBy === "User" && from !== "Intro" && from !== "Rejected") {
      pushReportUrl(url, position.current ?? 0);
    } else {
      replaceReportUrl(url);
    }
  }, [step, movedBy]);

  useEffect(() => {
    const flow = flowRef.current;
    const current = stepUrlRef.current;
    const urlChanged =
      previousUrl.current.urlStep !== urlStep || previousUrl.current.urlCaseId !== urlCaseId;
    previousUrl.current = { urlStep, urlCaseId };

    if (current == null) {
      return;
    }

    // After leaving, the app's onExit owns the URL, and its entry lost its position. A report
    // started again on this mount counts from its own first entry
    if (left.current) {
      position.current = undefined;
      return;
    }

    // The report's writes and Back or Forward give the entry its position. An entry without one
    // is the page the report opened on, or one a link added
    const known = getReportPosition();

    if (known != null) {
      position.current = known;
    } else {
      position.current = position.current == null ? 0 : position.current + 1;
      setReportPosition(position.current);
    }

    if (flow.isOpening) {
      // A saved link's URL is followed once its report opens. Once it can't be reopened, Back
      // leaves, as on the submitted step: there's no step to go back to. The app can mount the
      // report after the read failed: the URL it mounts on isn't a change
      if (urlChanged && flow.openingFailure != null) {
        flow.cancel();
      }
      return;
    }

    followUrl(flow, { ...current, urlStep, disputeCaseId: urlCaseId });
  }, [urlStep, urlCaseId]);

  // Runs after the step effect above, in the render where the case opens: keep this order
  useEffect(() => {
    const opened = wasOpening.current && !isOpening;
    wasOpening.current = isOpening;
    const flow = flowRef.current;
    const current = stepUrlRef.current;

    // Start a new report sets its own URL: only an opened report follows the URL
    if (opened && current != null && flow.step !== "Intro") {
      followUrl(flow, current);
    }
  }, [isOpening]);
};

export const FraudReport = ({
  flow,
  api,
  accountMemberships,
  accountMembershipsLoadFailed,
  onRetryAccountMemberships,
  currentAccountMembership,
  renderPicker,
  renderTransactionLink,
  stepUrl,
}: Props) => {
  const { step, values, detailsSteps, saving, error, errorCall } = flow;
  const containerRef = useRef<View>(null);
  const previousStep = useRef(step);
  // The documents step forgets its files when it unmounts: they are kept here, for its case
  const [storedDocuments, setStoredDocuments] = useState<Option<StoredDocuments>>(Option.None());

  const focusedError = step === "Intro" ? undefined : error.toUndefined();
  const { isOpening, openingFailure } = flow;
  // What a saved link shows: a change removes what had the focus (a button, the loading state)
  const openingState = isOpening ? (openingFailure ?? "Loading") : "Opened";
  const previousOpeningState = useRef(openingState);

  useStepUrl(flow, stepUrl);

  useEffect(() => {
    const stepChanged = previousStep.current !== step;
    const openingChanged = previousOpeningState.current !== openingState;
    previousStep.current = step;
    previousOpeningState.current = openingState;

    if (stepChanged || openingChanged || focusedError != null) {
      focusStep(containerRef.current);
    }
  }, [step, openingState, focusedError]);

  if (isOpening) {
    return (
      <View ref={containerRef}>
        <OpeningPage
          failure={openingFailure}
          onRetry={flow.retryOpening}
          onStartNew={() => {
            // The link's case is closed: the new report starts from the intro's URL
            if (flow.startNew() && stepUrl != null) {
              replaceReportUrl(stepUrl.getStepUrl(undefined, undefined));
            }
          }}
        />
      </View>
    );
  }

  // Only the documents step uploads: on any other step, `flow.uploading` is false
  const stepProps = {
    values,
    onNext: flow.next,
    onPrevious: flow.previous,
    loading: saving || flow.uploading,
  };

  // The rejected step has its own message: only an error, such as a failed "Try again", shows
  const shownError = error.filter(({ kind }) => step !== "Rejected" || kind === "error");

  const victimName = [
    ...accountMemberships,
    ...currentAccountMembership.match({ Some: current => [current], None: () => [] }),
  ].find(({ id }) => id === values.victimAccountMembershipId)?.name;

  const documents = flow.supportingDocumentCollectionId
    .flatMap(collectionId =>
      storedDocuments.flatMap(stored =>
        stored.collectionId === collectionId ? Option.Some(stored.documents) : Option.None(),
      ),
    )
    .getOr([]);

  const content = match(step)
    .with("Intro", () => <IntroStep onStart={() => flow.next()} onCancel={flow.cancel} />)
    .with("Victim", () => (
      <VictimStep
        values={values}
        onNext={flow.next}
        transactions={values.transactions}
        currentAccountMembership={currentAccountMembership}
        canReportForOthers={flow.canReportForOthers}
        accountMemberships={accountMemberships}
        accountMembershipsLoadFailed={accountMembershipsLoadFailed}
        onRetryAccountMemberships={onRetryAccountMemberships}
      />
    ))
    .with("Transactions", () => <TransactionsStep {...stepProps} renderPicker={renderPicker} />)
    .with("Incident", () => <IncidentStep {...stepProps} />)
    .with("Card", () => (
      <CardDetailsStep
        {...stepProps}
        hasTransfers={getCaseRail(values.transactions).toUndefined() === "Mixed"}
      />
    ))
    .with("Transfer", () => <TransferDetailsStep {...stepProps} />)
    .with("Fraudster", () => <FraudsterDetailsStep {...stepProps} />)
    .with("Documents", () =>
      // The draft exists from the transactions step on, so the collection does too
      flow.supportingDocumentCollectionId.match({
        None: () => null,
        Some: collectionId => (
          <DocumentsStep
            key={collectionId}
            supportingDocumentCollectionId={collectionId}
            api={api}
            initialDocuments={documents}
            onDocumentsChange={changed =>
              setStoredDocuments(Option.Some({ collectionId, documents: changed }))
            }
            onUploadingChange={flow.setUploading}
            {...stepProps}
          />
        ),
      }),
    )
    .with("Review", () => (
      <ReviewStep
        values={values}
        victimName={victimName}
        documents={documents}
        onSubmit={() => flow.next()}
        onPrevious={flow.previous}
        loading={saving}
        renderTransactionLink={renderTransactionLink}
      />
    ))
    .with("Submitted", () => <SubmittedStep />)
    .with("Rejected", () => <RejectedStep loading={saving} onRetry={() => flow.retry()} />)
    .exhaustive();

  return (
    <View ref={containerRef}>
      {step === "Intro" ? (
        content
      ) : (
        <FraudReportLayout
          activeStep={step}
          detailsSteps={detailsSteps}
          // No links while a call or an upload runs: the flow would refuse the step
          getStepUrl={
            stepUrl == null || saving || flow.uploading
              ? undefined
              : layoutStep =>
                  stepUrl.getStepUrl(
                    getFraudReportUrlStep(layoutStep),
                    flow.disputeCaseId.toUndefined(),
                  )
          }
        >
          {shownError.match({
            None: () => null,
            Some: error => (
              <ErrorAlert
                message={getFlowErrorMessage(error, errorCall.toUndefined())}
                details={getSentBackDetails(error, values.transactions)}
              />
            ),
          })}

          {content}
        </FraudReportLayout>
      )}
    </View>
  );
};
