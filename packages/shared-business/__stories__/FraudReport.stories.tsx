import { Future, Option, Result } from "@bloodyowl/boxed";
import { Meta, StoryObj } from "@storybook/react";
import { WithCurrentColor } from "@swan-io/lake/src/components/WithCurrentColor";
import { replaceUnsafe, useLocation } from "@zoontek/chicane";
import { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";
import { FraudReport } from "../src/components/FraudReport/FraudReport";
import { TransactionPicker } from "../src/components/FraudReport/TransactionPicker";
import type { FraudReportTransactionPickerProps } from "../src/components/FraudReport/TransactionsStep";
import { useFraudReportFlow } from "../src/hooks/useFraudReportFlow";
import type { FraudReportApi } from "../src/utils/fraudReport/api";
import {
  createFakeFraudReportApi,
  createFakeTransaction,
  FakeFraudReportApiConfig,
  sortPickerRowsByDate,
} from "../src/utils/fraudReport/fakeApi";
import type { FraudReportPickerRow } from "../src/utils/fraudReport/picker";
import { parseFraudReportUrlPath } from "../src/utils/fraudReport/routing";
import type { FraudReportAccountMembership } from "../src/utils/fraudReport/victim";
import { StoryBlock, StoryPart } from "./_StoriesComponents";

export default {
  title: "Fraud report/FraudReport",
  component: FraudReport,
} as Meta<typeof FraudReport>;

const ACCOUNT_ID = "account-1";

const styles = StyleSheet.create({
  mobile: {
    maxWidth: 390,
  },
  short: {
    height: 400,
    overflow: "scroll",
  },
  // The desktop stepper, whatever the test runner's viewport
  desktop: {
    width: 1000,
  },
});

const julia: FraudReportAccountMembership = { id: "member-1", name: "Julia Fox" };
const nicolas: FraudReportAccountMembership = { id: "member-2", name: "Nicolas Martin" };

const rewe = createFakeTransaction(
  "abe8df9b-1877-46ac-8535-ed01d88be739",
  "SepaCreditTransferOut",
  {
    counterparty: "REWE",
    executionDate: "2026-11-04T12:00:00.000Z",
    amount: { value: "3010.99", currency: "EUR" },
  },
);

const lidl = createFakeTransaction(
  "79a640cb-6223-423c-8321-4192f73f668b",
  "SepaInstantCreditTransferOut",
  {
    counterparty: "Lidl",
    executionDate: "2026-11-03T12:00:00.000Z",
    amount: { value: "9434.69", currency: "EUR" },
  },
);

const edeka = createFakeTransaction("5c1f0e7a-3d2b-4a8e-9f61-2b7c4d9e8a10", "CardOutDebit", {
  counterparty: "Edeka",
  executionDate: "2026-11-02T12:00:00.000Z",
  amount: { value: "58.20", currency: "EUR" },
});

const rows: FraudReportPickerRow[] = [rewe, lidl].map(transaction => ({
  transaction,
  cardAccountMembershipId: null,
  alreadyReported: false,
}));

const createApi = (config: Partial<FakeFraudReportApiConfig> = {}) =>
  createFakeFraudReportApi({
    transactions: [
      { id: rewe.id, type: "SepaCreditTransferOut", accountId: ACCOUNT_ID },
      { id: lidl.id, type: "SepaInstantCreditTransferOut", accountId: ACCOUNT_ID },
    ],
    accountMemberships: [julia, nicolas].map(({ id }) => ({ id, accountId: ACCOUNT_ID })),
    ...config,
  });

type ReportProps = {
  // Called once per mount, so each run of a story starts from a fresh adapter
  makeApi: () => FraudReportApi;
  pickerRows?: FraudReportPickerRow[];
  canReportForOthers?: boolean;
  asOperator?: boolean;
  accountMembershipsLoadFailed?: boolean;
  onRetryAccountMemberships?: () => void;
  // Keeps the step in the iframe's URL, as an app's route would
  withStepUrl?: boolean;
};

// The story's stand-in for an app route: `<iframe path>/fraud-report/<case ID>/<step>`, with the
// story's search. Before the first save, there's no case ID segment
const useStoryStepUrl = (enabled: boolean) => {
  const location = useLocation();
  const [{ base, search }] = useState(() => ({
    // Without its trailing slash, so the root path doesn't give `//fraud-report`, another host
    base: window.location.pathname.replace(/\/$/, ""),
    search: window.location.search,
  }));

  // Leaves the iframe's URL as it found it, so a reload opens the story again
  useEffect(
    () => (enabled ? () => replaceUnsafe(`${base}${search}`) : undefined),
    [base, enabled, search],
  );

  const reportPath = `${base}/fraud-report`;
  const inReport =
    location.raw.path === reportPath || location.raw.path.startsWith(`${reportPath}/`);

  const { disputeCaseId, urlStep } = parseFraudReportUrlPath(
    inReport
      ? location.raw.path
          .slice(reportPath.length + 1)
          .split("/")
          .filter(segment => segment !== "")
      : [],
  );

  return enabled
    ? {
        leave: () => replaceUnsafe(`${base}${search}`),
        urlStep,
        disputeCaseId,
        getStepUrl: (urlStep: string | undefined, disputeCaseId: string | undefined) =>
          `${[reportPath, disputeCaseId, urlStep].filter(segment => segment != null).join("/")}${search}`,
      }
    : undefined;
};

const Report = ({
  makeApi,
  pickerRows = rows,
  canReportForOthers = false,
  asOperator = false,
  accountMembershipsLoadFailed,
  onRetryAccountMemberships,
  withStepUrl = false,
}: ReportProps) => {
  const [api] = useState(makeApi);
  const stepUrl = useStoryStepUrl(withStepUrl);
  const [left, setLeft] = useState(false);
  const [sort, setSort] = useState<"Asc" | "Desc">("Desc");
  const flow = useFraudReportFlow({
    api,
    onExit: () => {
      // Replaces the report's first entry, as the apps' onExit does
      stepUrl?.leave();
      setLeft(true);
    },
    canReportForOthers,
  });

  const renderPicker = (props: FraudReportTransactionPickerProps) => (
    <TransactionPicker
      {...props}
      rows={sortPickerRowsByDate(pickerRows, sort)}
      victimAccountMembershipId={flow.values.victimAccountMembershipId}
      onSortChange={setSort}
    />
  );

  return left ? null : (
    <WithCurrentColor variant="live">
      <FraudReport
        flow={flow}
        api={api}
        accountMemberships={accountMembershipsLoadFailed === true ? [] : [julia, nicolas]}
        accountMembershipsLoadFailed={accountMembershipsLoadFailed}
        onRetryAccountMemberships={onRetryAccountMemberships}
        currentAccountMembership={asOperator ? Option.None() : Option.Some(julia)}
        renderPicker={renderPicker}
        stepUrl={stepUrl}
      />
    </WithCurrentColor>
  );
};

export const Flow = () => (
  <StoryBlock
    title="Fraud report"
    description={["The whole flow, from the intro to the confirmation, on the fake adapter"]}
  >
    <StoryPart title="Report for yourself">
      <Report makeApi={() => createApi({ delay: 300 })} />
    </StoryPart>
  </StoryBlock>
);

type Story = StoryObj<ReportProps>;

const render = (args: ReportProps) => <Report {...args} />;

type Canvas = ReturnType<typeof within>;
type User = ReturnType<typeof userEvent.setup>;

const findHeading = (canvas: Canvas, name: string) => canvas.findByRole("heading", { name });

const continueTo = async (canvas: Canvas, user: User, heading: string, button = "Continue") => {
  await user.click(canvas.getByRole("button", { name: button }));
  return findHeading(canvas, heading);
};

const expectBusy = (canvas: Canvas, name: string) =>
  waitFor(() => expect(canvas.getByRole("button", { name })).toHaveAttribute("aria-busy", "true"));

const selectRewe = async (canvas: Canvas, user: User, { withLidl = false } = {}) => {
  const modal = within(document.body);

  await user.click(canvas.getByRole("button", { name: "Select transactions" }));
  await user.click(await modal.findByRole("checkbox", { name: /^Select REWE/ }));
  if (withLidl) {
    await user.click(modal.getByRole("checkbox", { name: /^Select Lidl/ }));
  }
  await user.click(modal.getByRole("button", { name: "Confirm selection" }));
  await waitFor(() =>
    expect(modal.queryByRole("button", { name: "Confirm selection" })).toBeNull(),
  );
};

// Walks a transfer-only report, for the member themselves, up to the review step. With
// `checkLoading`, the adapter must answer slowly: Continue shows its loading state while it saves.
const walkToReview = async (
  canvas: Canvas,
  { checkLoading = false, forNicolas = false, withLidl = false } = {},
) => {
  const user = userEvent.setup({ pointerEventsCheck: 0 });
  const modal = within(document.body);

  await user.click(canvas.getByRole("button", { name: "Start" }));

  const victimHeading = await findHeading(
    canvas,
    forNicolas ? "Choose who this report is for" : "Confirm who this report is for",
  );
  await waitFor(() => expect(victimHeading).toHaveFocus());

  if (forNicolas) {
    await user.click(canvas.getByText("No"));
    await user.click(await canvas.findByRole("button", { name: /Who are you reporting for\?/ }));
    await user.click(await modal.findByRole("option", { name: /Nicolas Martin/ }));
  } else {
    await expect(canvas.getByText("Julia Fox")).toBeVisible();
  }

  const transactionsHeading = await continueTo(canvas, user, "Select transactions to report");
  await waitFor(() => expect(transactionsHeading).toHaveFocus());

  await selectRewe(canvas, user, { withLidl });

  await user.click(canvas.getByRole("button", { name: "Continue" }));
  if (checkLoading) {
    await expectBusy(canvas, "Continue");
  }
  await findHeading(canvas, "Describe what happened");

  await user.click(canvas.getByText("No"));
  await user.type(canvas.getByRole("textbox", { name: "What happened" }), "Payments I didn't make");
  await user.click(canvas.getByRole("button", { name: "Type of fraud" }));
  const [typology] = modal.getAllByRole("option");
  if (typology != null) {
    await user.click(typology);
  }

  await continueTo(canvas, user, "Select who you informed about the fraud");
  await continueTo(canvas, user, "Add supporting documents");

  await user.upload(
    canvas.getByLabelText(/Police report/),
    new File(["file"], "police_report.pdf", { type: "application/pdf" }),
  );
  await expect(await canvas.findByText("police_report.pdf")).toBeVisible();

  const reviewHeading = await continueTo(canvas, user, "Check your report", "Review report");
  await waitFor(() => expect(reviewHeading).toHaveFocus());

  return user;
};

export const ReportForYourself: Story = {
  args: { makeApi: () => createApi() },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ canvas }) => {
    const user = await walkToReview(canvas);

    await expect(canvas.getByText("Julia Fox")).toBeVisible();
    await expect(canvas.getByText("Payments I didn't make")).toBeVisible();

    await expect(
      canvas.getByRole("heading", { level: 3, name: /^Uploaded documents/ }),
    ).toHaveTextContent(/^Uploaded documents\s*1$/);
    await user.click(canvas.getByRole("button", { name: /^Uploaded documents/ }));
    await waitFor(() => expect(canvas.getByText("police_report.pdf")).toBeVisible());

    await continueTo(canvas, user, "Add supporting documents", "Previous");
    await expect(await canvas.findByText("police_report.pdf")).toBeVisible();
    await continueTo(canvas, user, "Check your report", "Review report");
    await expect(canvas.getByText(/^\d+\. Confirmation$/)).toBeVisible();

    const submittedHeading = await continueTo(canvas, user, "Report submitted", "Submit report");
    await waitFor(() => expect(submittedHeading).toHaveFocus());
    await expect(canvas.queryByText(/^\d+\. Confirmation$/)).toBeNull();
  },
};

// The adapter answers slowly, so the story sees the stepper while a save or an upload runs
export const StepUrls: Story = {
  args: { makeApi: () => createApi({ delay: 300 }), withStepUrl: true },
  parameters: { a11y: { test: "off" } },
  render: args => (
    <View style={styles.desktop}>
      <Report {...args} />
    </View>
  ),
  play: async ({ canvas }) => {
    const user = userEvent.setup({ pointerEventsCheck: 0 });
    const modal = within(document.body);

    await user.click(canvas.getByRole("button", { name: "Start" }));
    await findHeading(canvas, "Confirm who this report is for");
    await expect(window.location.pathname).toMatch(/\/fraud-report\/victim$/);
    await expect(canvas.queryAllByRole("link")).toHaveLength(0);

    await continueTo(canvas, user, "Select transactions to report");
    await expect(canvas.getAllByRole("link")).toHaveLength(1);
    await selectRewe(canvas, user);

    // No links while the draft saves: the flow would refuse the step
    await user.click(canvas.getByRole("button", { name: "Continue" }));
    await expectBusy(canvas, "Continue");
    await expect(canvas.queryAllByRole("link")).toHaveLength(0);

    await findHeading(canvas, "Describe what happened");
    // The first save gives the report its case ID, which every URL carries from then on
    await waitFor(() =>
      expect(window.location.pathname).toMatch(/\/fraud-report\/[\w-]+\/incident$/),
    );

    // Completed steps link to their URL; the active step and the later ones don't
    const links = canvas.getAllByRole("link");
    await expect(links).toHaveLength(2);
    await expect(links[0]).toHaveTextContent("1. Report for");
    await expect(links[0]?.getAttribute("href")).toMatch(/\/fraud-report\/[\w-]+\/victim\?/);
    await expect(links[1]).toHaveTextContent("2. Transactions");
    await expect(links[1]?.getAttribute("href")).toMatch(/\/fraud-report\/[\w-]+\/transactions\?/);

    await user.click(links[0] as HTMLElement);
    await findHeading(canvas, "Confirm who this report is for");
    await expect(window.location.pathname).toMatch(/\/fraud-report\/[\w-]+\/victim$/);
    await expect(canvas.queryAllByRole("link")).toHaveLength(0);

    await continueTo(canvas, user, "Select transactions to report");
    await continueTo(canvas, user, "Describe what happened");

    await user.click(canvas.getByText("No"));
    await user.type(
      canvas.getByRole("textbox", { name: "What happened" }),
      "Payments I didn't make",
    );
    await user.click(canvas.getByRole("button", { name: "Type of fraud" }));
    const [typology] = modal.getAllByRole("option");
    if (typology != null) {
      await user.click(typology);
    }

    await continueTo(canvas, user, "Select who you informed about the fraud");
    await continueTo(canvas, user, "Add supporting documents");
    await expect(canvas.getAllByRole("link").length).toBeGreaterThan(0);

    // No links while a document uploads either, and they come back once it's done
    await user.upload(
      canvas.getByLabelText(/Police report/),
      new File(["file"], "police_report.pdf", { type: "application/pdf" }),
    );
    await waitFor(() => expect(canvas.queryAllByRole("link")).toHaveLength(0));
    await waitFor(() => expect(canvas.getAllByRole("link").length).toBeGreaterThan(0));
  },
};

export const ReportForSomeoneElse: Story = {
  args: { makeApi: () => createApi(), canReportForOthers: true },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ canvas }) => {
    const user = await walkToReview(canvas, { forNicolas: true });

    await expect(canvas.getByText("Nicolas Martin")).toBeVisible();
    await expect(canvas.queryByText("Julia Fox")).toBeNull();

    await continueTo(canvas, user, "Report submitted", "Submit report");
  },
};

export const MembersLoadError: Story = {
  args: {
    makeApi: () => createApi(),
    canReportForOthers: true,
    asOperator: true,
    accountMembershipsLoadFailed: true,
    onRetryAccountMemberships: fn(),
  },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, canvas }) => {
    const user = userEvent.setup({ pointerEventsCheck: 0 });

    await user.click(canvas.getByRole("button", { name: "Start" }));
    const heading = await findHeading(canvas, "Choose who this report is for");
    await waitFor(() => expect(heading).toHaveFocus());

    const alert = canvas.getByRole("alert");
    await expect(alert).toHaveTextContent("We couldn't load the account members. Try again.");

    await user.click(within(alert).getByRole("button", { name: "Try again" }));
    await expect(args.onRetryAccountMemberships).toHaveBeenCalledTimes(1);
  },
};

export const ReportForYourselfWhileMembersFailed: Story = {
  args: { makeApi: () => createApi(), accountMembershipsLoadFailed: true },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ canvas }) => {
    await walkToReview(canvas);

    await expect(canvas.getByText("Julia Fox")).toBeVisible();
  },
};

export const CancelOnIntro: Story = {
  args: { makeApi: () => createApi() },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ canvas, canvasElement }) => {
    const user = userEvent.setup({ pointerEventsCheck: 0 });

    await findHeading(canvas, "Report fraud");
    await user.click(canvas.getByRole("button", { name: "Cancel" }));

    await waitFor(() => expect(canvasElement).toBeEmptyDOMElement());
  },
};

const networkError = () =>
  Future.value(Result.Error({ kind: "error" as const, error: new Error("Network error") }));

const typologyMissing = () =>
  Future.value(
    Result.Error({
      kind: "rejection" as const,
      rejection: {
        __typename: "DisputeCaseIncompleteRejection" as const,
        message: "",
        missingFields: [{ path: ["fraudDetails", "reportedTypology"] }],
      },
    }),
  );

// Each submit answers with the next outcome: "send" uses the fake adapter
const withSubmits = (
  api: FraudReportApi,
  outcomes: ("send" | "networkError" | "typologyMissing")[],
) => {
  let calls = 0;

  return {
    ...api,
    submit: (input: Parameters<FraudReportApi["submit"]>[0]) => {
      const outcome = outcomes[calls++] ?? "send";
      return outcome === "networkError"
        ? networkError()
        : outcome === "typologyMissing"
          ? typologyMissing()
          : api.submit(input);
    },
  };
};

export const ErrorOnSave: Story = {
  args: {
    makeApi: () => {
      const api = createApi();
      return { ...api, draft: fn(api.draft).mockImplementationOnce(networkError) };
    },
  },
  parameters: { a11y: { test: "off" } },
  render: args => (
    <View testID="scroller" style={styles.short}>
      <Report {...args} />
    </View>
  ),
  play: async ({ canvas }) => {
    const user = userEvent.setup({ pointerEventsCheck: 0 });

    await user.click(canvas.getByRole("button", { name: "Start" }));
    await continueTo(canvas, user, "Select transactions to report");
    await selectRewe(canvas, user);

    const scroller = canvas.getByTestId("scroller");
    scroller.scrollTop = scroller.scrollHeight;
    await expect(
      canvas.getByRole("heading", { name: "Select transactions to report" }).getBoundingClientRect()
        .bottom,
    ).toBeLessThanOrEqual(scroller.getBoundingClientRect().top);
    await user.click(canvas.getByRole("button", { name: "Continue" }));

    const alert = await canvas.findByRole("alert");
    await expect(alert).toHaveTextContent("We couldn't save your changes. Try again.");
    await waitFor(() => expect(alert).toHaveFocus());
    await expect(alert.getBoundingClientRect().top).toBeGreaterThanOrEqual(
      scroller.getBoundingClientRect().top,
    );
    await expect(
      canvas.getByRole("heading", { name: "Select transactions to report" }),
    ).toBeVisible();

    await continueTo(canvas, user, "Describe what happened");
    await expect(canvas.queryByRole("alert")).toBeNull();
  },
};

const expectSmallButtonsFillRow = async (buttons: HTMLElement[], row: HTMLElement) => {
  const { left, right } = row.getBoundingClientRect();
  const rects = buttons.map(button => button.getBoundingClientRect());

  await expect(rects.map(({ height }) => height)).toEqual(rects.map(() => 40));
  await expect(rects[0]?.left).toBeCloseTo(left, 0);
  await expect(rects.at(-1)?.right).toBeCloseTo(right, 0);
};

export const FlowOnMobile: Story = {
  args: { makeApi: () => createApi() },
  globals: { viewport: { value: "mobile1", isRotated: false } },
  parameters: { a11y: { test: "off" } },
  render: args => (
    <StoryPart title="Mobile" style={styles.mobile}>
      <View testID="report">
        <Report {...args} />
      </View>
    </StoryPart>
  ),
  play: async ({ canvas }) => {
    const user = userEvent.setup({ pointerEventsCheck: 0 });
    const row = canvas.getByTestId("report");

    await expectSmallButtonsFillRow(
      [
        canvas.getByRole("button", { name: "Cancel" }),
        canvas.getByRole("button", { name: "Start" }),
      ],
      row,
    );

    await continueTo(canvas, user, "Confirm who this report is for", "Start");
    await expectSmallButtonsFillRow([canvas.getByRole("button", { name: "Continue" })], row);

    await continueTo(canvas, user, "Select transactions to report");
    await expect(
      canvas.getByRole("button", { name: "Select transactions" }).getBoundingClientRect().height,
    ).toBe(40);
    await expectSmallButtonsFillRow(
      [
        canvas.getByRole("button", { name: "Previous" }),
        canvas.getByRole("button", { name: "Continue" }),
      ],
      row,
    );
  },
};

export const ErrorOnSubmit: Story = {
  args: { makeApi: () => withSubmits(createApi(), ["networkError"]) },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ canvas }) => {
    const user = await walkToReview(canvas);

    await user.click(canvas.getByRole("button", { name: "Submit report" }));

    const alert = await canvas.findByRole("alert");
    await expect(alert).toHaveTextContent("An error occurred");
    await waitFor(() => expect(alert).toHaveFocus());
    await expect(canvas.getByRole("heading", { name: "Check your report" })).toBeVisible();

    await continueTo(canvas, user, "Report submitted", "Submit report");
    await expect(canvas.queryByText("An error occurred")).toBeNull();
  },
};

export const SentBackToAStep: Story = {
  args: { makeApi: () => withSubmits(createApi(), ["typologyMissing"]) },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ canvas }) => {
    const user = await walkToReview(canvas);

    await user.click(canvas.getByRole("button", { name: "Submit report" }));

    await findHeading(canvas, "Describe what happened");
    const alert = canvas.getByRole("alert");
    await expect(alert).toHaveTextContent("Some information is missing from this report");
    // The reason comes before the heading: focus starts there
    await waitFor(() => expect(alert).toHaveFocus());
  },
};

const alreadyReported = () =>
  createApi({ delay: 300, alreadyReported: [{ transactionId: rewe.id, disputeCaseId: null }] });

const submitSpy = fn<FraudReportApi["submit"]>();

const spiedSubmitApi = () => {
  const api = alreadyReported();
  submitSpy.mockReset();
  submitSpy.mockImplementation(api.submit);
  return { ...api, submit: submitSpy };
};

export const RejectedThenTryAgain: Story = {
  args: { makeApi: spiedSubmitApi },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ canvas }) => {
    const user = await walkToReview(canvas, { checkLoading: true });

    await user.click(canvas.getByRole("button", { name: "Submit report" }));
    await expectBusy(canvas, "Submit report");

    const rejectedHeading = await findHeading(canvas, "Report not submitted");
    await waitFor(() => expect(rejectedHeading).toHaveFocus());
    // The stepper shows the last step as the active one
    await expect(canvas.getByRole("listitem", { current: "step" })).toHaveTextContent(
      "Confirmation",
    );
    // The rejected screen has its own message: no alert above it
    await expect(canvas.queryByRole("alert")).toBeNull();
    await expect(submitSpy).toHaveBeenCalledTimes(1);

    await user.click(canvas.getByRole("button", { name: "Try again" }));
    await expectBusy(canvas, "Try again");

    // Sent again with the answers kept, and rejected again
    await waitFor(() => expect(submitSpy).toHaveBeenCalledTimes(2));
    await expect(submitSpy.mock.calls[1]).toEqual(submitSpy.mock.calls[0]);
    await waitFor(() =>
      expect(canvas.getByRole("button", { name: "Try again" })).toHaveAttribute(
        "aria-busy",
        "false",
      ),
    );
    await expect(canvas.getByRole("heading", { name: "Report not submitted" })).toBeVisible();
    await expect(canvas.queryByRole("alert")).toBeNull();
    await waitFor(() =>
      expect(canvas.getByRole("heading", { name: "Report not submitted" })).toHaveFocus(),
    );
  },
};

export const TryAgainFails: Story = {
  args: { makeApi: () => withSubmits(alreadyReported(), ["send", "networkError"]) },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ canvas }) => {
    const user = await walkToReview(canvas);
    await continueTo(canvas, user, "Report not submitted", "Submit report");

    await user.click(canvas.getByRole("button", { name: "Try again" }));

    const alert = await canvas.findByRole("alert");
    await expect(alert).toHaveTextContent("An error occurred");
    await waitFor(() => expect(alert).toHaveFocus());
    await expect(canvas.getByRole("heading", { name: "Report not submitted" })).toBeVisible();
  },
};

export const Rejected: Story = {
  args: {
    makeApi: () =>
      createApi({ alreadyReported: [{ transactionId: rewe.id, disputeCaseId: null }] }),
  },
  render: args => (
    <StoryBlock title="Rejected" description={["The report ends on the rejected screen"]}>
      <StoryPart title="Desktop">
        <Report {...args} />
      </StoryPart>
    </StoryBlock>
  ),
  play: async ({ canvas }) => {
    const user = await walkToReview(canvas);
    await continueTo(canvas, user, "Report not submitted", "Submit report");
  },
};

const expectReweSentBack = async (canvas: Canvas, title: string, sentence: string) => {
  await findHeading(canvas, "Select transactions to report");
  const alert = await canvas.findByRole("alert");

  await expect(alert).toHaveTextContent(title);
  await expect(alert).toHaveTextContent(sentence);
  await waitFor(() => expect(alert).toHaveFocus());
  await expect(within(alert).getAllByRole("listitem")).toHaveLength(1);
  await expect(within(alert).getByRole("listitem")).toHaveTextContent(
    "04/11/2026 · REWE · €3,010.99 · SEPA Credit Transfer",
  );

  await expect(canvas.getByRole("button", { name: /^Remove REWE/ })).toBeVisible();
  await expect(canvas.getByRole("button", { name: /^Remove Lidl/ })).toBeVisible();
};

const expectSentBackFolds = async (canvas: Canvas, title: string, sentence: string) => {
  const user = userEvent.setup({ pointerEventsCheck: 0 });
  const alert = canvas.getByRole("alert");
  const fold = within(alert).getByRole("button", { name: "Show less" });

  await expect(fold).toHaveAttribute("aria-expanded", "true");
  await user.click(fold);

  const unfold = within(alert).getByRole("button", { name: "Show more" });

  await expect(unfold).toHaveAttribute("aria-expanded", "false");
  await expect(alert).toHaveTextContent(title);
  await expect(alert).not.toHaveTextContent(sentence);
  await expect(within(alert).queryByRole("listitem")).toBeNull();

  await user.click(unfold);

  await expect(within(alert).getByRole("button", { name: "Show less" })).toHaveAttribute(
    "aria-expanded",
    "true",
  );
  await expect(alert).toHaveTextContent(sentence);
  await expect(within(alert).getAllByRole("listitem")).toHaveLength(1);
};

export const CardAndTransfer: Story = {
  args: {
    makeApi: () =>
      createApi({
        transactions: [
          { id: rewe.id, type: "SepaCreditTransferOut", accountId: ACCOUNT_ID },
          {
            id: edeka.id,
            type: "CardOutDebit",
            accountId: ACCOUNT_ID,
            cardholderAccountMembershipId: julia.id,
          },
        ],
      }),
    pickerRows: [
      ...rows,
      { transaction: edeka, cardAccountMembershipId: julia.id, alreadyReported: false },
    ],
  },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ canvas }) => {
    const user = userEvent.setup({ pointerEventsCheck: 0 });
    const modal = within(document.body);

    await user.click(canvas.getByRole("button", { name: "Start" }));
    await findHeading(canvas, "Confirm who this report is for");
    await continueTo(canvas, user, "Select transactions to report");

    await user.click(canvas.getByRole("button", { name: "Select transactions" }));
    await user.click(await modal.findByRole("checkbox", { name: /^Select REWE/ }));
    await user.click(modal.getByRole("checkbox", { name: /^Select Edeka/ }));
    await user.click(modal.getByRole("button", { name: "Confirm selection" }));
    await waitFor(() =>
      expect(modal.queryByRole("button", { name: "Confirm selection" })).toBeNull(),
    );

    await continueTo(canvas, user, "Describe what happened");
    await user.type(
      canvas.getByRole("textbox", { name: "What happened" }),
      "Payments I didn't make",
    );
    await user.click(canvas.getByRole("button", { name: "Type of fraud" }));
    const [typology] = await modal.findAllByRole("option");
    if (typology != null) {
      await user.click(typology);
    }

    await continueTo(canvas, user, "Confirm the status of your cards");
    await user.click(canvas.getByRole("button", { name: /Select all that apply/ }));
    await user.click(await modal.findByRole("option", { name: "Bank or recipient" }));
    await user.keyboard("{Escape}");

    await continueTo(canvas, user, "Add supporting documents");
  },
};

export const AlreadyReportedSentBack: Story = {
  args: {
    makeApi: () =>
      createApi({ alreadyReported: [{ transactionId: rewe.id, disputeCaseId: null }] }),
  },
  render,
  play: async ({ canvas }) => {
    const user = await walkToReview(canvas, { withLidl: true });

    await user.click(canvas.getByRole("button", { name: "Submit report" }));

    await expectReweSentBack(
      canvas,
      "Some transactions were already reported",
      "1 of the transactions you selected was already reported. Remove it to continue.",
    );
    await waitFor(() => expect(canvas.getByRole("alert")).toHaveFocus());
  },
};

const saveReweAndLidl = async (canvas: Canvas) => {
  const user = userEvent.setup({ pointerEventsCheck: 0 });

  await user.click(canvas.getByRole("button", { name: "Start" }));
  await findHeading(canvas, "Confirm who this report is for");
  await continueTo(canvas, user, "Select transactions to report");
  await selectRewe(canvas, user, { withLidl: true });
  await user.click(canvas.getByRole("button", { name: "Continue" }));

  return user;
};

const tooOld = () =>
  createApi({
    transactions: [
      {
        id: rewe.id,
        type: "SepaCreditTransferOut",
        accountId: ACCOUNT_ID,
        reportingWindowEndsAt: "2026-01-01T00:00:00.000Z",
      },
      { id: lidl.id, type: "SepaInstantCreditTransferOut", accountId: ACCOUNT_ID },
    ],
  });

export const TooOldSentBack: Story = {
  args: { makeApi: tooOld },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ canvas }) => {
    await saveReweAndLidl(canvas);

    await expectReweSentBack(
      canvas,
      "Some transactions are too old to report",
      "You can only report transactions from the last 13 months. Remove them to continue.",
    );
    await expectSentBackFolds(
      canvas,
      "Some transactions are too old to report",
      "You can only report transactions from the last 13 months. Remove them to continue.",
    );
  },
};

export const NotReportableSentBack: Story = {
  args: {
    makeApi: () =>
      createApi({
        transactions: [
          {
            id: rewe.id,
            type: "SepaCreditTransferOut",
            accountId: ACCOUNT_ID,
            notReportableReason: "TransactionStatusNotReportable",
          },
          { id: lidl.id, type: "SepaInstantCreditTransferOut", accountId: ACCOUNT_ID },
        ],
      }),
  },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ canvas }) => {
    await saveReweAndLidl(canvas);

    await expectReweSentBack(
      canvas,
      "Some transactions can't be reported",
      "Remove them from your report to continue.",
    );
  },
};

export const RemoveSentBackTransaction: Story = {
  args: { makeApi: tooOld },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ canvas }) => {
    const user = await saveReweAndLidl(canvas);

    await expect(await canvas.findByRole("alert")).toHaveTextContent("REWE");
    await user.click(canvas.getByRole("button", { name: /^Remove REWE/ }));

    await continueTo(canvas, user, "Describe what happened");
    await expect(canvas.queryByRole("alert")).toBeNull();
  },
};
