import { Meta, StoryObj } from "@storybook/react";
import { WithCurrentColor } from "@swan-io/lake/src/components/WithCurrentColor";
import { noop } from "@swan-io/lake/src/utils/function";
import { ComponentProps } from "react";
import { StyleSheet, View } from "react-native";
import { expect, fn, waitFor, within } from "storybook/test";
import { FraudReportLayout } from "../src/components/FraudReport/FraudReportLayout";
import { IncidentStep } from "../src/components/FraudReport/IncidentStep";
import { DESCRIPTION_MAX_LENGTH } from "../src/utils/fraudReport/validation";
import { StoryBlock, StoryPart } from "./_StoriesComponents";

export default {
  title: "Fraud report/FraudReportIncidentStep",
  component: IncidentStep,
} as Meta<typeof IncidentStep>;

const styles = StyleSheet.create({
  mobile: {
    maxWidth: 390,
  },
});

type Props = ComponentProps<typeof IncidentStep>;

const answers: Props["values"] = {
  reportedReason: "Manipulated",
  reportedTypology: "FakeAdvisor",
  description:
    "Someone called me pretending to be my bank advisor and asked me to approve a payment.",
  discoveredAt: "2026-10-21",
};

const invalidAnswers: Props["values"] = {
  ...answers,
  description: "a".repeat(DESCRIPTION_MAX_LENGTH + 1),
  discoveredAt: "2999-01-01",
};

const Step = ({ values = {}, loading, onNext = noop, onPrevious = noop }: Partial<Props>) => (
  <FraudReportLayout activeStep="Incident" detailsSteps={[]}>
    <IncidentStep values={values} loading={loading} onNext={onNext} onPrevious={onPrevious} />
  </FraudReportLayout>
);

export const States: StoryObj<typeof IncidentStep> = {
  render: () => (
    <WithCurrentColor variant="live">
      <StoryBlock title="Incident step" description={["What happened during the fraud"]}>
        <StoryPart title="Missing answers">
          <View testID="missingAnswers">
            <Step />
          </View>
        </StoryPart>

        <StoryPart title="Invalid answers">
          <View testID="invalidAnswers">
            <Step values={invalidAnswers} />
          </View>
        </StoryPart>

        <StoryPart title="No answer yet">
          <Step />
        </StoryPart>

        <StoryPart title="Tricked into paying">
          <Step values={answers} />
        </StoryPart>

        <StoryPart title="Not tricked, no date">
          <Step
            values={{
              reportedReason: "Unauthorized",
              reportedTypology: "Other",
              description: "I don't recognize this card payment.",
            }}
          />
        </StoryPart>

        <StoryPart title="Saving">
          <Step values={answers} loading={true} />
        </StoryPart>

        <StoryPart title="No answer yet, mobile" style={styles.mobile}>
          <Step />
        </StoryPart>

        <StoryPart title="Tricked into paying, mobile" style={styles.mobile}>
          <Step values={answers} />
        </StoryPart>
      </StoryBlock>
    </WithCurrentColor>
  ),
  play: async ({ canvas, userEvent }) => {
    for (const testId of ["missingAnswers", "invalidAnswers"]) {
      await userEvent.click(
        within(canvas.getByTestId(testId)).getByRole("button", { name: "Continue" }),
      );
    }

    await canvas.findByText("Tell us what happened.");
    await canvas.findByText("Keep this under 2,000 characters.");
  },
};

const render = (args: Props) => (
  <WithCurrentColor variant="live">
    <Step {...args} />
  </WithCurrentColor>
);

export const MissingAnswers: StoryObj<typeof IncidentStep> = {
  args: { values: {}, onNext: fn(), onPrevious: fn() },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole("button", { name: "Type of fraud" })).toHaveTextContent(
      /^Select$/,
    );

    await userEvent.click(canvas.getByRole("button", { name: "Continue" }));

    await expect(await canvas.findByText("Tell us what happened.")).toBeVisible();
    await expect(await canvas.findByText("Select the type of fraud.")).toBeVisible();
    await expect(args.onNext).not.toHaveBeenCalled();
  },
};

export const InvalidAnswers: StoryObj<typeof IncidentStep> = {
  args: { values: invalidAnswers, onNext: fn(), onPrevious: fn() },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Continue" }));

    await expect(await canvas.findByText("Keep this under 2,000 characters.")).toBeVisible();
    await expect(await canvas.findByText("Enter a date that's today or earlier.")).toBeVisible();
    await expect(args.onNext).not.toHaveBeenCalled();
  },
};

export const InvalidDate: StoryObj<typeof IncidentStep> = {
  args: { values: { ...answers, discoveredAt: undefined }, onNext: fn(), onPrevious: fn() },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.type(canvas.getByPlaceholderText("DD/MM/YYYY"), "31022026");
    await userEvent.click(canvas.getByRole("button", { name: "Continue" }));

    await expect(await canvas.findByText("Enter a valid date.")).toBeVisible();
    await expect(args.onNext).not.toHaveBeenCalled();
  },
};

export const IncompleteDate: StoryObj<typeof IncidentStep> = {
  args: { values: { ...answers, discoveredAt: undefined }, onNext: fn(), onPrevious: fn() },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.type(canvas.getByPlaceholderText("DD/MM/YYYY"), "2110");
    await userEvent.click(canvas.getByRole("button", { name: "Continue" }));

    await expect(await canvas.findByText("Enter the day, month, and year.")).toBeVisible();
    await expect(args.onNext).not.toHaveBeenCalled();
  },
};

export const PickFromCalendar: StoryObj<typeof IncidentStep> = {
  args: { values: { ...answers, discoveredAt: undefined }, onNext: fn(), onPrevious: fn() },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, canvas, userEvent }) => {
    const today = new Date();
    const lastMonth = new Date(today.getFullYear(), today.getMonth() - 1, 1);
    const month = String(lastMonth.getMonth() + 1).padStart(2, "0");
    const year = lastMonth.getFullYear();

    await userEvent.click(canvas.getByRole("button", { name: "Open" }));
    const calendar = within(await within(document.body).findByRole("dialog"));
    await userEvent.click(calendar.getByRole("button", { name: "Previous month" }));
    await userEvent.click(calendar.getByText("1"));

    await expect(canvas.getByPlaceholderText("DD/MM/YYYY")).toHaveValue(`01/${month}/${year}`);

    for (const _ of [1, 2, 3]) {
      await userEvent.click(calendar.getByRole("button", { name: "Next month" }));
    }
    await expect(calendar.getByText("1").closest("[aria-disabled]")).toHaveAttribute(
      "aria-disabled",
      "true",
    );

    await userEvent.keyboard("{Escape}");
    await userEvent.click(canvas.getByRole("button", { name: "Continue" }));

    await waitFor(() => expect(args.onNext).toHaveBeenCalledTimes(1));
    await expect(args.onNext).toHaveBeenCalledWith({
      ...answers,
      discoveredAt: `${year}-${month}-01`,
    });
  },
};

export const Answer: StoryObj<typeof IncidentStep> = {
  args: { values: {}, onNext: fn(), onPrevious: fn() },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Yes"));
    await userEvent.type(canvas.getByRole("textbox", { name: "What happened" }), "A fake advisor");
    await userEvent.click(canvas.getByRole("button", { name: "Type of fraud" }));
    await userEvent.click(within(document.body).getByRole("option", { name: "Fake bank advisor" }));
    await userEvent.type(canvas.getByPlaceholderText("DD/MM/YYYY"), "21102026");
    await userEvent.click(canvas.getByRole("button", { name: "Continue" }));

    await waitFor(() => expect(args.onNext).toHaveBeenCalledTimes(1));
    await expect(args.onNext).toHaveBeenCalledWith({
      reportedReason: "Manipulated",
      reportedTypology: "FakeAdvisor",
      description: "A fake advisor",
      discoveredAt: "2026-10-21",
    });
  },
};

export const NotTrickedByDefault: StoryObj<typeof IncidentStep> = {
  args: { values: {}, onNext: fn(), onPrevious: fn() },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.type(
      canvas.getByRole("textbox", { name: "What happened" }),
      "I don't recognize this payment",
    );
    await userEvent.click(canvas.getByRole("button", { name: "Type of fraud" }));
    await userEvent.click(within(document.body).getByRole("option", { name: "Other" }));
    await userEvent.click(canvas.getByRole("button", { name: "Continue" }));

    await waitFor(() => expect(args.onNext).toHaveBeenCalledTimes(1));
    await expect(args.onNext).toHaveBeenCalledWith({
      reportedReason: "Unauthorized",
      reportedTypology: "Other",
      description: "I don't recognize this payment",
      discoveredAt: undefined,
    });
  },
};

export const TypeOfFraudOrder: StoryObj<typeof IncidentStep> = {
  args: { values: {}, onNext: fn(), onPrevious: fn() },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Type of fraud" }));

    const options = await within(document.body).findAllByRole("option");
    await expect(options.map(option => option.textContent)).toEqual([
      "Fake bank advisor",
      "Fake supplier or invoice",
      "Fake website",
      "Impersonation or phishing",
      "Investment scam",
      "Romance scam",
      "Other",
    ]);
  },
};

export const PreviousAnswers: StoryObj<typeof IncidentStep> = {
  args: { values: answers, onNext: fn(), onPrevious: fn() },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByPlaceholderText("DD/MM/YYYY")).toHaveValue("21/10/2026");

    await userEvent.click(canvas.getByText("No"));
    await userEvent.click(canvas.getByRole("button", { name: "Continue" }));

    await waitFor(() => expect(args.onNext).toHaveBeenCalledTimes(1));
    await expect(args.onNext).toHaveBeenCalledWith({ ...answers, reportedReason: "Unauthorized" });
  },
};

export const Previous: StoryObj<typeof IncidentStep> = {
  args: { values: {}, onNext: fn(), onPrevious: fn() },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Previous" }));

    await expect(args.onPrevious).toHaveBeenCalledTimes(1);
    await expect(args.onNext).not.toHaveBeenCalled();
    await expect(canvas.queryByText("Tell us what happened.")).toBeNull();
  },
};

export const EmptiedDate: StoryObj<typeof IncidentStep> = {
  args: { values: { ...answers, discoveredAt: undefined }, onNext: fn(), onPrevious: fn() },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.type(canvas.getByPlaceholderText("DD/MM/YYYY"), "2110");
    await userEvent.click(canvas.getByRole("button", { name: "Continue" }));

    await expect(await canvas.findByText("Enter the day, month, and year.")).toBeVisible();

    await userEvent.clear(canvas.getByPlaceholderText("DD/MM/YYYY"));

    await waitFor(() => expect(canvas.queryByText("Enter the day, month, and year.")).toBeNull());

    await userEvent.click(canvas.getByRole("button", { name: "Continue" }));

    await waitFor(() => expect(args.onNext).toHaveBeenCalledTimes(1));
    await expect(args.onNext).toHaveBeenCalledWith({ ...answers, discoveredAt: undefined });
  },
};

export const ClearedSavedDate: StoryObj<typeof IncidentStep> = {
  args: { values: answers, onNext: fn(), onPrevious: fn() },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.clear(canvas.getByPlaceholderText("DD/MM/YYYY"));
    await userEvent.click(canvas.getByRole("button", { name: "Continue" }));

    await waitFor(() => expect(args.onNext).toHaveBeenCalledTimes(1));
    await expect(args.onNext).toHaveBeenCalledWith({ ...answers, discoveredAt: undefined });
  },
};
