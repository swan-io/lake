# Fraud report

Rules for code in the fraud report feature: reporting fraudulent transactions to Swan as a dispute case, in Web Banking and the Dashboard. These are current rules only. When a rule changes, update it here in the same change.

## Glossary

- **Dispute case**: what the API stores. The only type is `Fraud` (`FraudDisputeCase`). Statuses: `Draft`, `Expired`, `Canceled`, `Submitted`.
- **Fraud report**: the flow that builds a dispute case, from the intro to the submitted screen.
- **Victim**: the account membership the fraud was committed against. On a case with card transactions, it is the cardholder, derived by Swan. On a transfer-only case, the flow sends `victimAccountMembershipId`.
- **Rail**: card or transfer. A case is card-only, transfer-only or mixed, depending on the transactions it holds.
- **Rejection**: a typed answer from a mutation that the flow can act on (`__typename` ends with `Rejection`). An **error** is anything else: network, `FORBIDDEN`, `BAD_USER_INPUT`.
- **Adapter**: the `FraudReportApi` object an app passes in. It holds the app's GraphQL client and token.

## Where things go

- `utils/fraudReport/`: types, adapter interface, fake adapter, and the pure logic (validation, form ↔ input conversion, prefill, resume step, rejection → step mapping, stepper). A screen's own logic (its starting state, its options, what Continue sends) goes in `utils/fraudReport/<screen>.ts`, like `victim.ts`, so it can be unit-tested.
- `hooks/useFraudReportFlow.ts`: the flow (draft → update → submit or cancel, step moves, rejection routing). It talks only to the adapter.
- `components/FraudReport/`: the screens and the `FraudReport` component.
- `__stories__/FraudReport.stories.tsx`: the whole flow, on the fake adapter. Each screen also has its own `__stories__/FraudReport<Screen>.stories.tsx`, with every state.
- `utils/__tests__/fraudReport.<file>.test.ts`: unit tests of `utils/fraudReport/`. The flow hook's tests: `hooks/__tests__/useFraudReportFlow.test.ts`, on the fake adapter.
- A screen's own interactions (a button calling its prop) are tested with a `play` function in its story, run by `pnpm test-a11y`. Turn the a11y check off on that story when another story of the screen already runs it.
- Strings: `locales/`, keys prefixed `fraudReport.`.
- Rejection messages: `rejection.<__typename>` keys, shown with `translateError(error.rejection)`. One exception: `DisputeCaseTransactionsLimitExceededRejection` is shown with `getTransactionsLimitMessage` (`messages.ts`), so the message gives the limit. Passing the whole `FraudReportApiError` shows the generic error. `fraudReport.types.test.ts` checks that every rejection in `types.ts` has one.

## Adapter contract

- Lake never owns a GraphQL client, a token or a route. The app passes data access in through `FraudReportApi`, like `SupportingDocumentCollection` takes `generateUpload` and `uploadFile`.
- Types in `types.ts` mirror the partner GraphQL schema. Input types match the schema field for field. `FraudReportCase` flattens objects to IDs (`accountId`, `victimAccountMembershipId`) and names `reportedTransactions` `transactions`. Empty values are `null` (empty lists are `[]`), enums are string unions and rejections keep their GraphQL `__typename`. The app maps its generated types onto them in its adapter, so a schema change breaks the app build in the adapter, not in Lake.
- Every adapter call returns `Future<Result<Value, FraudReportApiError<Rejection>>>`. An adapter maps a payload whose `__typename` ends with `Rejection` to `{ kind: "rejection" }`, and everything else (client errors, GraphQL errors) to `{ kind: "error" }`.
- `update` follows the API: a field left out keeps the stored value, `null` clears it. `transactionIds` can be left out, never cleared. A group that is sent (`fraudDetails`, `fraudCardDetails`, `fraudTransferDetails`) replaces the stored group whole: a field left out of it is cleared.
- `FraudReportCase.transactions` lists only the transactions the caller can view, each with its rail and what the transactions step shows (type, execution date, counterparty, amount). During a session, take the rails from the user's current selection; read `transactions` only when resuming a case.
- Build `transactionIds` for `update` from the user's selection, never from `FraudReportCase.transactions`: hidden transactions would be dropped from the case. Leave it out when the selection didn't change.
- `getCase` returns `None` for a case that doesn't exist or that the caller can't read. `findDrafts` returns the account's drafts that include one of the given transactions, newest first.
- Until the API ships them: every adapter call maps the case with `transactions: []` (no `reportedTransactions` yet), `findDrafts` returns `[]`, `cancel` returns `{ kind: "error" }`, and uploads can't send the dispute case document purposes.
- Don't add app-specific fields (project ID, member ID, permission names) to the adapter. Pass what the screens need as props.

## Flow rules

- Victim first, then transactions, then the incident, details and documents.
- Details goes through the Card sub-step when the selection has a card transaction, Transfer when it has a transfer, and Fraudster when `reportedReason` is `Manipulated`, in the order of `fraudReportDetailsSteps`. Take the sub-steps from `getDetailsSteps` (`stepper.ts`), in the flow and in the inputs. While Fraudster isn't among them, send the fraudster answers as `null`.
- Nothing is saved before the transactions are picked: the first draft needs at least one transaction ID. The transactions step's Next drafts the case, or updates it once it exists. The incident's and each Details sub-step's Next sends one update. The documents step's Next submits the case. Going back never calls the API.
- A step moves on with `next(values)`, passing only its own fields. On a rejection, the flow moves to the step `getRejectionStep` returns, with the values kept, and exposes it as `error`. On an error (network, `FORBIDDEN`, `BAD_USER_INPUT`), it stays on the step with the values, exposes it as `error`, and Next sends the call again. `error` stays until the user presses Next, Previous or Cancel again. The submitted step has none; on the rejected step it stays. While a call is pending, Next, Previous and Cancel do nothing. Only Cancel moves from the submitted or the rejected step.
- `cancel()` discards the report: the flow starts over from the intro, then calls the `onExit` the app passes to it. Before the draft exists, and on the submitted or the rejected step, it makes no API call. Otherwise it cancels the draft through the adapter first. A rejection or an error from cancel is handled like one from Next, and `onExit` isn't called. Leaving without `cancel` keeps the draft until it expires.
- Resume: when the app passes `resumeFrom` (the account and the transactions the report starts from), the flow calls `findDrafts` once at start and exposes the latest draft as `resumable`. Not finding drafts, or a failed call, starts a new report. While the lookup runs, Next on the intro does nothing; after 5 seconds without an answer the flow gives up and starts a new report. The offer lasts only on the intro: `resume()` and `startOver()` work there, and starting the report closes the offer and keeps the old draft. `resume()` prefills with `toFormValues`, keeps the case as the saved draft and opens the step `getResumeStep` (`resume.ts`) returns: the first one the user hasn't answered, never the victim. A draft that doesn't hold every `resumeFrom` transaction opens on the transactions step, so the user can add the others. `startOver()` cancels the old draft, then closes the offer so a new report starts. On an error it keeps the offer and exposes the error, so the user can try again or resume; on a rejection the case is no longer a draft, so it closes the offer. If the case was submitted elsewhere, it goes to the submitted screen instead, with the case ID.
- Where a rejection sends the user is decided only in `getRejectionStep` (`rejections.ts`): back to a step where the user can fix it, or `Rejected` for the final screen. An incomplete case goes to the earliest step of its missing fields. A field with no input in the form can't be fixed: if nothing else can, the report is rejected. A field whose sub-step isn't in the flow goes to the step that adds it (Incident for Fraudster, Transactions for Card). A wrong status on a case that is already submitted goes to the submitted screen.
- A new victim removes the card transactions from the selection, since they were made with the previous victim's cards, even when the previous victim isn't known; transfers stay (`getVictimChange`, `victim.ts`). The card answers (`isLostOrStolen`, `lostOrStolenNoticedAt`, `hasContactedMerchant`) go with them. The victim step warns before it. The flow exposes the victim only in `values`, and the case ID as `disputeCaseId` once the draft exists.
- The transaction picker shows only the victim's cards, filtered on the client from the card's account membership.
- The picker lists only transactions that can be reported: it leaves out a row whose `alreadyReported` is true. The app sets it for a transaction in a submitted case; a draft doesn't count. No tag or disabled row for them (Design). The app still passes those rows: the picker counts the loaded rows to page. A selected transaction that is already reported stays selected, like one that isn't listed.
- A report takes at most `MAX_TRANSACTIONS` transactions (`transactions.ts`): never write the number elsewhere, in code or in a string (`{max}`). The picker lets the user tick more, then says how many to remove and doesn't confirm; the whole selection counts, with the transactions that aren't listed. Build the message with `getTransactionsLimitMessage` (`messages.ts`), also for `DisputeCaseTransactionsLimitExceededRejection`, with its `maxTransactionCount` as `max`.
- `victimAccountMembershipId` is sent only on transfer-only cases. `fraudCardDetails` is sent only with card transactions, `fraudTransferDetails` only with transfers.
- Analytics: `FraudReport` emits flow events through an `onEvent` prop, with no personal data (no names or free text). Lake doesn't know which analytics tool the app uses.

## Form and validation

- `FraudReportFormValues` (`toInput.ts`) holds what the user entered, as API values (enums, `YYYY-MM-DD` dates). Build inputs only with `toDraftInput` and `toUpdateInput`.
- `toUpdateInput` takes the saved case's ID as `disputeCaseId` and the transaction IDs last sent (the user's selection, not the case's `transactions`). It leaves `transactionIds` out when the selection is the same.
- `toFormValues` (`prefill.ts`) fills the form from a resumed draft. A victim the caller can't see stays out, so the update keeps the stored one. Its `transactions` are only the ones the caller can view, and the rail comes from them: until the API says whether some are hidden, a resumed case can show the wrong Details sub-steps, send a victim the API rejects, or drop hidden transactions when the selection changes.
- The card sub-step's "actions taken" are form values: Merchant is `hasContactedMerchant`, Police is `hasFiledPoliceComplaint`. Continue on the card sub-step sends a selected action as `true`, an unselected one as `null`. `toFormValues` fills both from a resumed draft.
- The transfer sub-step's "actions taken" work the same way: Bank or recipient is `hasContactedBankOrBeneficiary`, Police is the same `hasFiledPoliceComplaint` as on the card sub-step. Its mapping is in `transfer.ts`. An update on a case with transfers always sends `fraudTransferDetails`, with `null` for an empty answer, so a removed answer is cleared; a draft sends it only once answered.
- On the card sub-step, the noticed date shows only when the card was lost or stolen, and is cleared otherwise, even when a resumed draft holds a date without an answer. The step's mapping (actions ↔ flags, what Continue sends) is in `card.ts`. An update on a case with card transactions always sends `fraudCardDetails`, with `null` for each empty answer, so a removed answer is cleared.
- On resume, the card sub-step counts as answered only through its card answers (`isLostOrStolen`, `hasContactedMerchant`), not the police complaint, which belongs to the shared `fraudDetails`. The transfer sub-step always counts as answered: "Bank or recipient" has no "No", so an empty answer can't tell a skipped step from a seen one.
- Validators (`validation.ts`) return a `FraudReportValidationError` code, never text. Each screen maps the codes to its own strings.
- A date is in the future when it is after today in UTC.
- Get a transaction's rail from its type with `getTransactionRail` (`rail.ts`). A type with no rail can't be reported. An adapter sets a `FraudReportTransaction`'s `rail` this way, never separately from its `type`. The fake adapter's seeds and `createFakeTransaction` take a `type` and derive the rail from it.
- On the fraudster sub-step, "Did you share…?" No sends `sharedInformationWithFraudster: ["None"]`, Yes sends the items picked, and no answer, or Yes with nothing picked, leaves it empty (`fraudster.ts`). `None` is never offered in the list, so it can't be mixed with other values. The sub-step counts as answered on resume when either of its lists is filled.

## Screens

- Every step from Victim to the submitted screen renders inside `FraudReportLayout` (`components/FraudReport/FraudReportLayout.tsx`). The intro has no stepper. Fraud report steps aren't links: don't give them a URL.
- Give the layout the active step and the Details sub-steps the report goes through, in any order. The active one can be left out.
- Change the steps and the sub-step bars in `getFraudReportStepper` (`stepper.ts`), not in the layout.
- Use Lake's components as they are, set only through their props. Don't override their styles, or copy them, to match a Figma frame: when a frame and the design system differ, the design system wins.
- A step that leads to another ends with `FraudReportFooter`, rendered inside `FraudReportLayout`, for Previous and Continue. Leave `onPrevious` out on the first step.
- The stepper and the footer use the current color, which the app sets.
- A step reads whether the layout is small with `useFraudReportSmallLayout()` and doesn't measure it again.
- A step's props include `FraudReportStepProps<K>` (`FraudReportLayout.tsx`), `K` being the form fields it owns: it starts from `values` and calls `onNext` with the same fields, so `FraudReport` wires it with `values={flow.values}` and `onNext={flow.next}`. Fields it reads but doesn't own come as separate props. It never shows or sends a value that is no longer among its options.
- The victim step takes the account memberships to pick from, the current one and the selected transactions as props. A membership can carry a phone number, which the app passes ready to display; it is shown under the name. The current one is `None` for an operator, who picks from every listed member. The app decides which memberships are listed.
- A selected transaction carries what the transactions step shows: the picker returns whole rows, and a resumed case gets them from `reportedTransactions`. Compute the total with `getTransactionsTotal` (`transactions.ts`). It counts in cents, so it assumes amounts with two decimals, and shows the first transaction's currency: mixed currencies are pending Product.
- The transactions step renders the picker through its `renderPicker` prop. The picker gets the current selection and confirms the whole new selection; closing it changes nothing.
- The transaction picker (`TransactionPicker.tsx`) takes the rows to list as props: `rows` (each transaction with its card's account membership, `null` for a transfer), the victim, `loading`, `hasMore` and `onEndReached`. The app loads and pages them. The picker calls `onEndReached` when the end of the list is in view, and again after each page while it still is, since a page can hold no row for this victim; never while `loading` is true. After 3 pages in a row with no row for the victim it stops and shows "Load more transactions", so it never pages through a whole account on its own. The app passes `onEndReached` whenever `hasMore` is true and makes a second call for the same page harmless. "Select all" covers the loaded rows only. Which rows are listed and how ticking changes the selection is in `picker.ts`. Each opening starts from the step's selection, and a selected transaction that isn't listed (not loaded yet) stays selected.
- The picker's filter bar (`TransactionPickerFilters.tsx`) shows only when the app passes `onFiltersChange`. The picker holds the filters (`FraudReportPickerFilters`, `pickerFilters.ts`): a search, a range of execution dates (`fromDate` and `toDate`, `YYYY-MM-DD`, both included), an exact amount and transaction types. A filter that isn't set has no key. `onFiltersChange` gets all of them each time one changes, the search 500 ms after the last key. The app runs the query and passes the matching `rows`: the picker filters nothing itself, apart from the victim. The app gets the dates for `TransactionsFiltersInput` from `toExecutionDateBounds`. There is no "Paid to" filter: the API has none, and the search covers the counterparty. A filter change keeps the selection and starts the count of pages without rows again. Closing the picker through `onClose` or `onConfirm` calls `onFiltersChange` with no filter, and each opening starts without any: an app that hides the picker another way drops its filters itself.

## Stubs

- `fakeApi.ts` is the only stub. It runs the API's checks in the API's order on seeded transactions and account memberships. Use it in stories and tests. Never ship it in an app. Build transaction rows for stories and tests with `createFakeTransaction`.
- The fake doesn't run the input format checks (dates in the future, string formats, `None` with other values): the client-side validators own them.
- When the API changes, update `types.ts`, then the fake adapter, then the tests.

## Patterns to copy

- Data access through props and callbacks: `components/SupportingDocumentCollection.tsx`.
- Stories: `__stories__/SupportingDocumentCollection.stories.tsx` and `__stories__/_StoriesComponents.tsx`.
- Unit tests for pure logic: `utils/__tests__/validation.test.ts`.
- Branch on unions with `ts-pattern`. Use Boxed from `@bloodyowl/boxed` (`Option`, `Result`, `AsyncData`, `Future`) over null checks and thrown errors.
