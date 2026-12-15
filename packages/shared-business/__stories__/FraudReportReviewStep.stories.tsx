import { Meta, StoryObj } from "@storybook/react";
import { WithCurrentColor } from "@swan-io/lake/src/components/WithCurrentColor";
import { noop } from "@swan-io/lake/src/utils/function";
import { ComponentProps } from "react";
import { StyleSheet } from "react-native";
import { expect, fn, waitFor } from "storybook/test";
import { FraudReportLayout } from "../src/components/FraudReport/FraudReportLayout";
import { ReviewStep } from "../src/components/FraudReport/ReviewStep";
import type { FraudReportDocument } from "../src/utils/fraudReport/documents";
import { createFakeTransaction } from "../src/utils/fraudReport/fakeApi";
import { getDetailsSteps } from "../src/utils/fraudReport/stepper";
import type { FraudReportFormValues } from "../src/utils/fraudReport/toInput";
import { StoryBlock, StoryPart } from "./_StoriesComponents";

export default {
  title: "Fraud report/FraudReportReviewStep",
  component: ReviewStep,
} as Meta<typeof ReviewStep>;

const styles = StyleSheet.create({
  mobile: {
    maxWidth: 390,
  },
  narrow: {
    maxWidth: 300,
  },
});

type Props = ComponentProps<typeof ReviewStep>;

const rewe = createFakeTransaction("abe8df9b-1877-46ac-8535-ed01d88be739", "CardOutDebit", {
  executionDate: "2026-11-04T09:12:00.000Z",
  counterparty: "REWE",
  amount: { value: "3010.99", currency: "EUR" },
});

const edeka = createFakeTransaction(
  "1de6ae7d-d05e-4dc0-8ed8-7c98c9849d69",
  "SepaCreditTransferOut",
  {
    executionDate: "2026-05-27T14:30:00.000Z",
    counterparty: "Edeka",
    amount: { value: "657.75", currency: "EUR" },
  },
);

const everyAnswer: FraudReportFormValues = {
  transactions: [rewe, edeka],
  victimAccountMembershipId: "member-1",
  reportedReason: "Manipulated",
  reportedTypology: "FakeAdvisor",
  description:
    "On the morning of November 12th, I received an email that appeared to be from my bank, informing me of unusual activity on my account. I followed the link and entered my login credentials. Shortly after, I noticed several payments I didn't make.",
  discoveredAt: "2026-10-21",
  fraudsterChannels: ["Phone", "Email"],
  sharedInformationWithFraudster: ["SwanPasscode"],
  hasFiledPoliceComplaint: true,
  isLostOrStolen: true,
  lostOrStolenNoticedAt: "2026-10-21",
  hasContactedMerchant: true,
  hasContactedBankOrBeneficiary: true,
};

const documents: FraudReportDocument[] = [
  {
    purpose: "PoliceReport",
    file: { id: "file-1", name: "police-report.pdf", statusInfo: { status: "Uploaded" } },
  },
  {
    purpose: "Other",
    file: { id: "file-2", name: "bank-call-screenshot.png", statusInfo: { status: "Uploaded" } },
  },
];

const transferOnly: FraudReportFormValues = {
  transactions: [edeka],
  reportedReason: "Unauthorized",
  reportedTypology: "Other",
  description: "Payments I didn't make",
};

const tagBox = (text: HTMLElement) => {
  let element: HTMLElement | null = text;
  while (element && getComputedStyle(element).backgroundColor === "rgba(0, 0, 0, 0)") {
    element = element.parentElement;
  }
  return element;
};

const Step = ({
  values = everyAnswer,
  victimName = "Nicolas Saison",
  documents: stepDocuments = documents,
  loading,
  onSubmit = noop,
  onPrevious = noop,
  renderTransactionLink,
}: Partial<Props>) => (
  <FraudReportLayout activeStep="Review" detailsSteps={getDetailsSteps(values)}>
    <ReviewStep
      values={values}
      victimName={victimName}
      documents={stepDocuments}
      loading={loading}
      onSubmit={onSubmit}
      onPrevious={onPrevious}
      renderTransactionLink={renderTransactionLink}
    />
  </FraudReportLayout>
);

export const States = () => (
  <WithCurrentColor variant="live">
    <StoryBlock title="Review step" description={["The whole report, before it is sent"]}>
      <StoryPart title="Card, transfer and fraudster answers">
        <Step />
      </StoryPart>

      <StoryPart title="Transfer only, optional answers left empty, no documents">
        <Step values={transferOnly} documents={[]} />
      </StoryPart>

      <StoryPart title="Submitting">
        <Step loading={true} />
      </StoryPart>

      <StoryPart title="Mobile" style={styles.mobile}>
        <Step />
      </StoryPart>
    </StoryBlock>
  </WithCurrentColor>
);

const openTile = async (
  canvas: Parameters<NonNullable<StoryObj<typeof ReviewStep>["play"]>>[0]["canvas"],
  userEvent: Parameters<NonNullable<StoryObj<typeof ReviewStep>["play"]>>[0]["userEvent"],
  name: RegExp,
) => {
  const toggle = canvas.getByRole("button", { name });
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await userEvent.click(toggle);
  await expect(toggle).toHaveAttribute("aria-expanded", "true");

  const content = document.getElementById(toggle.getAttribute("aria-controls") ?? "");
  await waitFor(() => expect(content).toBeVisible());
};

const isBetween = (element: HTMLElement, from: HTMLElement, to: HTMLElement) =>
  (from.compareDocumentPosition(element) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0 &&
  (to.compareDocumentPosition(element) & Node.DOCUMENT_POSITION_PRECEDING) !== 0;

const render = (args: Props) => (
  <WithCurrentColor variant="live">
    <Step {...args} />
  </WithCurrentColor>
);

export const DetailsOfTheReport: StoryObj<typeof ReviewStep> = {
  args: { values: transferOnly, onSubmit: fn(), onPrevious: fn() },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.queryByRole("heading", { name: "Review" })).toBeNull();
    await expect(
      canvas.getByText(
        "You can't change your report after you submit it. To fix something, go back to previous steps.",
      ),
    ).toBeVisible();

    const title = canvas.getByRole("heading", { level: 2, name: "Check your report" });
    const firstLabel = canvas.getByText("What happened");
    await expect(title.getBoundingClientRect().left).toBeCloseTo(
      firstLabel.getBoundingClientRect().left,
      0,
    );

    const tileTitle = canvas.getByRole("heading", { level: 3, name: /^Transactions/ });
    await expect(getComputedStyle(title).fontSize).toBe(getComputedStyle(tileTitle).fontSize);
    await expect(getComputedStyle(title).fontWeight).toBe(getComputedStyle(tileTitle).fontWeight);

    await expect(canvas.getByText("Payments I didn't make")).toBeVisible();
    await expect(canvas.getByText("Reporting for")).toBeVisible();
    await expect(canvas.getByText("Type of fraud")).toBeVisible();
    await expect(canvas.queryByText("Contact channels")).toBeNull();
    await expect(canvas.queryByText("Card lost or stolen")).toBeNull();

    await expect(canvas.getByText("Edeka")).not.toBeVisible();

    await openTile(canvas, userEvent, /^Transactions/);
    await expect(canvas.getByText("Edeka")).toBeVisible();
    await expect(canvas.queryAllByRole("link")).toEqual([]);
  },
};

export const UnansweredQuestions: StoryObj<typeof ReviewStep> = {
  args: {
    values: {
      transactions: [rewe, edeka],
      reportedReason: "Manipulated",
      reportedTypology: "FakeAdvisor",
      description: "Someone called me",
      discoveredAt: "",
    },
    onSubmit: fn(),
    onPrevious: fn(),
  },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ canvas }) => {
    const labels = [
      "Fraud noticed on",
      "Contact channels",
      "Bank details or account access shared",
      "Who was informed about the fraud",
      "Card lost or stolen",
    ].map(label => canvas.getByText(label));
    const noAnswers = canvas.getAllByText("No answer");
    await expect(noAnswers).toHaveLength(labels.length);

    for (const [index, noAnswer] of noAnswers.entries()) {
      const label = labels[index];
      const nextLabel = labels[index + 1];
      await expect(noAnswer).toBeVisible();
      await expect(getComputedStyle(noAnswer).fontStyle).toBe("italic");
      await expect(noAnswer.getBoundingClientRect().left).toBeCloseTo(
        label?.getBoundingClientRect().left ?? 0,
        0,
      );
      await expect(
        (label?.compareDocumentPosition(noAnswer) ?? 0) & Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
      await expect(
        (nextLabel?.compareDocumentPosition(noAnswer) ?? Node.DOCUMENT_POSITION_PRECEDING) &
          Node.DOCUMENT_POSITION_PRECEDING,
      ).toBe(Node.DOCUMENT_POSITION_PRECEDING);
    }

    await expect(canvas.getByText("Yes")).toBeVisible();
    await expect(canvas.queryByText("No")).toBeNull();
    await expect(canvas.queryByText("Invalid Date")).toBeNull();
  },
};

export const SharedWithNothingPicked: StoryObj<typeof ReviewStep> = {
  args: {
    values: {
      transactions: [rewe],
      reportedReason: "Manipulated",
      reportedTypology: "FakeAdvisor",
      description: "Someone called me",
      sharedInformationAnswer: "Yes",
    },
    onSubmit: fn(),
    onPrevious: fn(),
  },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ canvas }) => {
    const sharedAnswer = canvas.getByText("Bank details or account access shared");
    const sharedInformation = canvas.getByText("Information shared");
    const informedParties = canvas.getByText("Who was informed about the fraud");

    await expect(
      canvas.getAllByText("Yes").some(yes => isBetween(yes, sharedAnswer, sharedInformation)),
    ).toBe(true);
    await expect(
      canvas
        .getAllByText("No answer")
        .some(noAnswer => isBetween(noAnswer, sharedInformation, informedParties)),
    ).toBe(true);
  },
};

export const NothingShared: StoryObj<typeof ReviewStep> = {
  args: {
    values: {
      transactions: [rewe],
      reportedReason: "Manipulated",
      reportedTypology: "FakeAdvisor",
      description: "Someone called me",
      sharedInformationWithFraudster: ["None"],
      sharedInformationAnswer: "No",
    },
    onSubmit: fn(),
    onPrevious: fn(),
  },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ canvas }) => {
    const sharedAnswer = canvas.getByText("Bank details or account access shared");
    const informedParties = canvas.getByText("Who was informed about the fraud");

    await expect(
      canvas.getAllByText("No").some(no => isBetween(no, sharedAnswer, informedParties)),
    ).toBe(true);
    await expect(canvas.queryByText("Information shared")).toBeNull();
  },
};

export const AnswerLabels: StoryObj<typeof ReviewStep> = {
  args: {
    values: {
      ...everyAnswer,
      fraudsterChannels: ["Application", "Sms"],
      sharedInformationWithFraudster: [
        "BankDetails",
        "CardDetails",
        "VerificationCode",
        "SwanPasscode",
        "PartnerPassword",
        "PersonalInformation",
        "Other",
      ],
    },
    onSubmit: fn(),
    onPrevious: fn(),
  },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ canvas, canvasElement }) => {
    await document.fonts.ready;

    for (const answer of [
      "Application",
      "SMS",
      "Bank account details",
      "Password for your banking app",
      "Personal information",
      "Merchant",
      "Bank or recipient",
      "Police — I have reported the fraud",
    ]) {
      await expect(canvas.getByText(answer)).toBeVisible();
    }

    await expect(canvas.queryByText(/^Application, /)).toBeNull();
    await expect(canvas.queryByText(/^Merchant, /)).toBeNull();

    const boxOf = (text: string) => tagBox(canvas.getByText(text))?.getBoundingClientRect();

    const application = boxOf("Application");
    const sms = boxOf("SMS");
    await expect((sms?.left ?? 0) - (application?.right ?? 0)).toBeCloseTo(8, 0);

    const firstShared = boxOf("Bank account details");
    const sharedTops = [
      "Card details",
      "One-time verification code",
      "Passcode used to confirm payments",
      "Password for your banking app",
      "Personal information",
      "Other",
    ].map(text => boxOf(text)?.top ?? 0);
    const secondLineTop = Math.min(...sharedTops.filter(top => top > (firstShared?.top ?? 0)));
    await expect(secondLineTop - (firstShared?.top ?? 0)).toBeCloseTo(32, 0);

    const labels = [
      "Reporting for",
      "Tricked or manipulated",
      "Type of fraud",
      "Fraud noticed on",
      "Contact channels",
      "Bank details or account access shared",
      "Information shared",
      "Who was informed about the fraud",
      "Card lost or stolen",
      "Missing cards as from",
    ].map(label => canvas.getByText(label));

    for (const [index, label] of labels.slice(1).entries()) {
      const position = labels[index]?.compareDocumentPosition(label) ?? 0;
      await expect(position & Node.DOCUMENT_POSITION_FOLLOWING).toBe(
        Node.DOCUMENT_POSITION_FOLLOWING,
      );
    }

    const iconOffset = (value: HTMLElement, label: HTMLElement) =>
      value.getBoundingClientRect().left - label.getBoundingClientRect().left;

    await expect(
      iconOffset(canvas.getByText("Nicolas Saison"), canvas.getByText("Reporting for")),
    ).toBeCloseTo(24, 0);

    const [discoveredAt, noticedAt] = canvas.getAllByText("21/10/2026");
    await expect(
      discoveredAt && iconOffset(discoveredAt, canvas.getByText("Fraud noticed on")),
    ).toBeCloseTo(24, 0);
    await expect(
      noticedAt && iconOffset(noticedAt, canvas.getByText("Missing cards as from")),
    ).toBeCloseTo(24, 0);

    const separatorsBetween = (from: string, to: HTMLElement) => {
      const top = canvas.getByText(from).getBoundingClientRect().top;
      const bottom = to.getBoundingClientRect().top;
      return [...canvasElement.querySelectorAll("div")]
        .map(element => element.getBoundingClientRect())
        .filter(({ height, width, top: y }) => height === 1 && width > 100 && y > top && y < bottom)
        .map(({ top: y }) => Math.round(y));
    };

    await expect(boxOf("Other")?.bottom ?? 0).toBeGreaterThan(
      boxOf("Police — I have reported the fraud")?.bottom ?? 0,
    );

    const informedRow = separatorsBetween(
      "Information shared",
      canvas.getByText("Card lost or stolen"),
    );
    await expect(informedRow).toHaveLength(2);
    await expect(informedRow[0]).toBe(informedRow[1]);

    await expect(
      separatorsBetween(
        "Card lost or stolen",
        canvas.getByRole("button", { name: /^Transactions/ }),
      ),
    ).toEqual([]);
  },
};

export const Submit: StoryObj<typeof ReviewStep> = {
  args: { onSubmit: fn(), onPrevious: fn() },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Submit report" }));

    await expect(args.onSubmit).toHaveBeenCalledTimes(1);
    await expect(args.onPrevious).not.toHaveBeenCalled();
  },
};

export const Previous: StoryObj<typeof ReviewStep> = {
  args: { onSubmit: fn(), onPrevious: fn() },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Previous" }));

    await expect(args.onPrevious).toHaveBeenCalledTimes(1);
    await expect(args.onSubmit).not.toHaveBeenCalled();
  },
};

export const Submitting: StoryObj<typeof ReviewStep> = {
  args: { loading: true, onSubmit: fn(), onPrevious: fn() },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, canvas, userEvent }) => {
    const user = userEvent.setup({ pointerEventsCheck: 0 });

    await user.click(canvas.getByRole("button", { name: "Submit report" }));
    await user.click(canvas.getByRole("button", { name: "Previous" }));

    await expect(args.onSubmit).not.toHaveBeenCalled();
    await expect(args.onPrevious).not.toHaveBeenCalled();
  },
};

export const TransactionLink: StoryObj<typeof ReviewStep> = {
  args: {
    onSubmit: fn(),
    onPrevious: fn(),
    renderTransactionLink: transaction => <a href={`#${transaction.id}`}>{transaction.id}</a>,
  },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ canvas, userEvent }) => {
    await openTile(canvas, userEvent, /^Transactions/);

    const links = canvas.getAllByRole("link");

    await expect(links.map(link => link.getAttribute("href"))).toEqual([
      `#${rewe.id}`,
      `#${edeka.id}`,
    ]);

    const [, reweRow, edekaRow, ...otherRows] = canvas.getAllByRole("row");
    await expect(otherRows).toEqual([]);
    await expect(reweRow && getComputedStyle(reweRow).boxShadow).toContain("inset");
    await expect(edekaRow && getComputedStyle(edekaRow).boxShadow).toBe("none");
  },
};

export const TransactionsOnMobile: StoryObj<typeof ReviewStep> = {
  args: {
    renderTransactionLink: transaction => <a href={`#${transaction.id}`}>{transaction.id}</a>,
  },
  parameters: { a11y: { test: "off" } },
  render: args => (
    <WithCurrentColor variant="live">
      <StoryPart title="Mobile" style={styles.mobile}>
        <Step {...args} />
      </StoryPart>
    </WithCurrentColor>
  ),
  play: async ({ canvas, userEvent }) => {
    await openTile(canvas, userEvent, /^Transactions/);

    const title = canvas.getByRole("heading", { level: 3, name: /^Transactions/ });
    const { left } = title.getBoundingClientRect();

    const { right } = canvas.getByRole("button", { name: /^Transactions/ }).getBoundingClientRect();

    for (const name of ["REWE", "Edeka"]) {
      await expect(canvas.getByText(name).getBoundingClientRect().left).toBeCloseTo(left, 0);
    }

    const links = canvas.getAllByRole("link");
    await expect(links).toHaveLength(2);

    for (const link of links) {
      const arrow = link.querySelector("svg");
      await expect(arrow?.getBoundingClientRect().right).toBeCloseTo(right, 0);
    }
  },
};

export const UploadedDocuments: StoryObj<typeof ReviewStep> = {
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ canvas, userEvent }) => {
    await expect(
      canvas.getByRole("heading", { level: 3, name: /^Uploaded documents/ }),
    ).toHaveTextContent(/^Uploaded documents\s*2$/);
    await expect(canvas.getByText("police-report.pdf")).not.toBeVisible();

    await openTile(canvas, userEvent, /^Uploaded documents/);

    await expect(canvas.getByText("police-report.pdf")).toBeVisible();
    await expect(canvas.getByText("bank-call-screenshot.png")).toBeVisible();
    await expect(canvas.queryByRole("button", { name: "Remove" })).toBeNull();
  },
};

export const NoDocuments: StoryObj<typeof ReviewStep> = {
  args: { documents: [] },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ canvas, userEvent }) => {
    await expect(
      canvas.getByRole("heading", { level: 3, name: /^Uploaded documents/ }),
    ).toHaveTextContent(/^Uploaded documents\s*0$/);

    await openTile(canvas, userEvent, /^Uploaded documents/);

    await expect(canvas.getByText("No documents uploaded")).toBeVisible();
  },
};

export const LongAnswerOnNarrowScreen: StoryObj<typeof ReviewStep> = {
  parameters: { a11y: { test: "off" } },
  render: args => (
    <WithCurrentColor variant="live">
      <StoryPart title="Narrow screen" style={styles.narrow}>
        <Step {...args} />
      </StoryPart>
    </WithCurrentColor>
  ),
  play: async ({ canvas }) => {
    await document.fonts.ready;

    const text = canvas.getByText("Police — I have reported the fraud");
    const tag = tagBox(text);

    let tile = tag?.parentElement ?? null;
    while (tile && getComputedStyle(tile).backgroundColor !== "rgb(255, 255, 255)") {
      tile = tile.parentElement;
    }

    const tagRect = tag?.getBoundingClientRect();
    const tileRect = tile?.getBoundingClientRect();

    await expect(tagRect?.height).toBeGreaterThan(24);
    await expect(tagRect?.right).toBeLessThanOrEqual((tileRect?.right ?? 0) - 32 + 0.5);
    await expect(text.scrollWidth).toBeLessThanOrEqual(text.clientWidth);

    await expect(tagBox(canvas.getByText("Merchant"))?.getBoundingClientRect().height).toBeCloseTo(
      24,
      0,
    );
  },
};
