import { Meta, StoryObj } from "@storybook/react";
import { WithCurrentColor } from "@swan-io/lake/src/components/WithCurrentColor";
import { noop } from "@swan-io/lake/src/utils/function";
import { ComponentProps } from "react";
import { StyleSheet } from "react-native";
import { expect, fn } from "storybook/test";
import { FraudReportLayout } from "../src/components/FraudReport/FraudReportLayout";
import { ReviewStep } from "../src/components/FraudReport/ReviewStep";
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

const transferOnly: FraudReportFormValues = {
  transactions: [edeka],
  reportedReason: "Unauthorized",
  reportedTypology: "Other",
  description: "Payments I didn't make",
};

const Step = ({
  values = everyAnswer,
  victimName = "Nicolas Saison",
  loading,
  onSubmit = noop,
  onPrevious = noop,
  renderTransactionLink,
}: Partial<Props>) => (
  <FraudReportLayout activeStep="Review" detailsSteps={getDetailsSteps(values)}>
    <ReviewStep
      values={values}
      victimName={victimName}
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

      <StoryPart title="Transfer only, optional answers left empty">
        <Step values={transferOnly} />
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

const render = (args: Props) => (
  <WithCurrentColor variant="live">
    <Step {...args} />
  </WithCurrentColor>
);

export const DetailsOfTheReport: StoryObj<typeof ReviewStep> = {
  args: { values: transferOnly, onSubmit: fn(), onPrevious: fn() },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ canvas }) => {
    await expect(canvas.queryAllByRole("link")).toEqual([]);
    await expect(canvas.getByText("Payments I didn't make")).toBeVisible();
    await expect(canvas.getByText("Reporting for")).toBeVisible();
    await expect(canvas.getByText("Type of fraud")).toBeVisible();
    await expect(canvas.queryByText("Contact channel")).toBeNull();
    await expect(canvas.queryByText("Cards lost or stolen")).toBeNull();
    await expect(canvas.queryByText("Fraud noticed on")).toBeNull();
  },
};

export const AnswerLabels: StoryObj<typeof ReviewStep> = {
  args: {
    values: {
      ...everyAnswer,
      fraudsterChannels: ["Application", "Sms"],
      sharedInformationWithFraudster: ["BankDetails", "PartnerPassword", "PersonalInformation"],
    },
    onSubmit: fn(),
    onPrevious: fn(),
  },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Application, SMS")).toBeVisible();
    await expect(
      canvas.getByText("Bank account details, Password for your banking app, Personal information"),
    ).toBeVisible();
    await expect(
      canvas.getByText("Merchant, Bank or recipient, Police — I have reported the fraud"),
    ).toBeVisible();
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
  play: async ({ canvas }) => {
    const links = canvas.getAllByRole("link");

    await expect(links.map(link => link.getAttribute("href"))).toEqual([
      `#${rewe.id}`,
      `#${edeka.id}`,
    ]);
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
  play: async ({ canvas }) => {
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
