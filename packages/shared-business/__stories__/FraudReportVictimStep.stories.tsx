import { Option } from "@bloodyowl/boxed";
import { Meta, StoryObj } from "@storybook/react";
import { LakeButton } from "@swan-io/lake/src/components/LakeButton";
import { LakeText } from "@swan-io/lake/src/components/LakeText";
import { Space } from "@swan-io/lake/src/components/Space";
import { WithCurrentColor } from "@swan-io/lake/src/components/WithCurrentColor";
import { noop } from "@swan-io/lake/src/utils/function";
import { ComponentProps, useState } from "react";
import { StyleSheet } from "react-native";
import { expect, fireEvent, fn, waitFor, within } from "storybook/test";
import { FraudReportLayout } from "../src/components/FraudReport/FraudReportLayout";
import { VictimStep } from "../src/components/FraudReport/VictimStep";
import { createFakeTransaction } from "../src/utils/fraudReport/fakeApi";
import { FraudReportAccountMembership } from "../src/utils/fraudReport/victim";
import { StoryBlock, StoryPart } from "./_StoriesComponents";

export default {
  title: "Fraud report/FraudReportVictimStep",
  component: VictimStep,
  args: { canReportForOthers: true },
} as Meta<typeof VictimStep>;

const styles = StyleSheet.create({
  mobile: {
    maxWidth: 390,
  },
});

const julia: FraudReportAccountMembership = {
  id: "member-1",
  name: "Julia Fox",
  phoneNumber: "+33 6 12 34 56 78",
};

const accountMemberships: FraudReportAccountMembership[] = [
  julia,
  { id: "member-2", name: "Nicolas Saison", phoneNumber: "+33 6 98 76 54 32" },
  { id: "member-3", name: "Ada Lovelace" },
];

const asMember = Option.Some(julia);
const asOperator = Option.None<FraudReportAccountMembership>();

const Step = ({
  currentAccountMembership,
  canReportForOthers = true,
  victimAccountMembershipId,
  accountMembershipsLoadFailed,
  onNext = noop,
}: {
  currentAccountMembership: Option<FraudReportAccountMembership>;
  canReportForOthers?: boolean;
  victimAccountMembershipId?: string;
  accountMembershipsLoadFailed?: boolean;
  onNext?: ComponentProps<typeof VictimStep>["onNext"];
}) => (
  <FraudReportLayout activeStep="Victim" detailsSteps={[]}>
    <VictimStep
      currentAccountMembership={currentAccountMembership}
      canReportForOthers={canReportForOthers}
      accountMemberships={accountMembershipsLoadFailed === true ? [] : accountMemberships}
      accountMembershipsLoadFailed={accountMembershipsLoadFailed}
      onRetryAccountMemberships={noop}
      transactions={[]}
      values={{ victimAccountMembershipId }}
      onNext={onNext}
    />
  </FraudReportLayout>
);

const InteractivePart = ({
  title,
  currentAccountMembership,
  canReportForOthers,
}: {
  title: string;
  currentAccountMembership: Option<FraudReportAccountMembership>;
  canReportForOthers?: boolean;
}) => {
  const [sent, setSent] = useState<string>();

  return (
    <StoryPart title={title}>
      <Step
        currentAccountMembership={currentAccountMembership}
        canReportForOthers={canReportForOthers}
        onNext={values => setSent(JSON.stringify(values))}
      />
      <Space height={16} />
      <LakeText>onNext: {sent ?? "not called"}</LakeText>
    </StoryPart>
  );
};

export const Interactive = () => (
  <WithCurrentColor variant="live">
    <StoryBlock title="Victim step" description={["Who the fraud was committed against"]}>
      <InteractivePart title="Member" currentAccountMembership={asMember} />
      <InteractivePart
        title="Member who can only report for themselves"
        currentAccountMembership={asMember}
        canReportForOthers={false}
      />
      <InteractivePart title="Operator" currentAccountMembership={asOperator} />
    </StoryBlock>
  </WithCurrentColor>
);

export const States = () => (
  <WithCurrentColor variant="live">
    <StoryBlock title="Victim step" description={["Victim step states"]}>
      <StoryPart title="Member, no answer yet">
        <Step currentAccountMembership={asMember} />
      </StoryPart>

      <StoryPart title="Member, reporting for themselves">
        <Step currentAccountMembership={asMember} victimAccountMembershipId="member-1" />
      </StoryPart>

      <StoryPart title="Member, reporting for another member">
        <Step currentAccountMembership={asMember} victimAccountMembershipId="member-2" />
      </StoryPart>

      <StoryPart title="Member, previous victim no longer listed">
        <Step currentAccountMembership={asMember} victimAccountMembershipId="member-9" />
      </StoryPart>

      <StoryPart title="Member who can only report for themselves">
        <Step currentAccountMembership={asMember} canReportForOthers={false} />
      </StoryPart>

      <StoryPart title="Operator, no member picked">
        <Step currentAccountMembership={asOperator} />
      </StoryPart>

      <StoryPart title="Operator, a member picked">
        <Step currentAccountMembership={asOperator} victimAccountMembershipId="member-3" />
      </StoryPart>

      <StoryPart title="Member, reporting for another member, members failed to load">
        <Step
          currentAccountMembership={asMember}
          victimAccountMembershipId="member-2"
          accountMembershipsLoadFailed={true}
        />
      </StoryPart>

      <StoryPart title="Operator, members failed to load">
        <Step currentAccountMembership={asOperator} accountMembershipsLoadFailed={true} />
      </StoryPart>

      <StoryPart title="Member, reporting for themselves, mobile" style={styles.mobile}>
        <Step currentAccountMembership={asMember} victimAccountMembershipId="member-1" />
      </StoryPart>

      <StoryPart title="Member, reporting for another member, mobile" style={styles.mobile}>
        <Step currentAccountMembership={asMember} victimAccountMembershipId="member-2" />
      </StoryPart>

      <StoryPart title="Member who can only report for themselves, mobile" style={styles.mobile}>
        <Step currentAccountMembership={asMember} canReportForOthers={false} />
      </StoryPart>

      <StoryPart title="Operator, a member picked, mobile" style={styles.mobile}>
        <Step currentAccountMembership={asOperator} victimAccountMembershipId="member-3" />
      </StoryPart>

      <StoryPart title="Operator, members failed to load, mobile" style={styles.mobile}>
        <Step currentAccountMembership={asOperator} accountMembershipsLoadFailed={true} />
      </StoryPart>
    </StoryBlock>
  </WithCurrentColor>
);

type Props = ComponentProps<typeof VictimStep>;

const card = createFakeTransaction("card-1", "CardOutDebit");
const transfer = createFakeTransaction("transfer-1", "SepaCreditTransferOut");

const render = (args: Props) => (
  <WithCurrentColor variant="live">
    <FraudReportLayout activeStep="Victim" detailsSteps={[]}>
      <VictimStep {...args} />
    </FraudReportLayout>
  </WithCurrentColor>
);

const reportedForJulia = {
  currentAccountMembership: asMember,
  accountMemberships,
  values: { victimAccountMembershipId: "member-1" },
};

const pickNicolas = async ({
  canvas,
  userEvent,
}: {
  canvas: ReturnType<typeof within>;
  userEvent: { click: (element: Element) => Promise<void> };
}) => {
  await userEvent.click(canvas.getByText("No"));
  await userEvent.click(await canvas.findByRole("button", { name: /Who are you reporting for\?/ }));
  await userEvent.click(within(document.body).getByRole("option", { name: /Nicolas Saison/ }));
};

export const ChangeVictim: StoryObj<typeof VictimStep> = {
  args: { ...reportedForJulia, transactions: [card, transfer], onNext: fn() },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, canvas, userEvent }) => {
    await pickNicolas({ canvas, userEvent });
    await userEvent.click(canvas.getByRole("button", { name: "Continue" }));

    const modal = within(document.body);
    const title = await modal.findByText("Change the victim?");
    await waitFor(() => expect(title).toBeVisible());
    await expect(
      modal.getByText(
        "The card transactions you selected belong to the previous victim and will be removed from this report. Transfers stay selected.",
      ),
    ).toBeVisible();
    await expect(args.onNext).not.toHaveBeenCalled();

    await userEvent.click(modal.getByRole("button", { name: "Change victim" }));

    await expect(args.onNext).toHaveBeenCalledWith({ victimAccountMembershipId: "member-2" });
  },
};

export const ChangeVictimCardsOnly: StoryObj<typeof VictimStep> = {
  args: { ...reportedForJulia, transactions: [card], onNext: fn() },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ canvas, userEvent }) => {
    await pickNicolas({ canvas, userEvent });
    await userEvent.click(canvas.getByRole("button", { name: "Continue" }));

    const modal = within(document.body);
    const message = await modal.findByText(
      "The card transactions you selected belong to the previous victim and will be removed from this report.",
    );
    await waitFor(() => expect(message).toBeVisible());
    await expect(modal.queryByText(/Transfers stay selected/)).toBeNull();
  },
};

export const CancelVictimChange: StoryObj<typeof VictimStep> = {
  args: { ...reportedForJulia, transactions: [card, transfer], onNext: fn() },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, canvas, userEvent }) => {
    await pickNicolas({ canvas, userEvent });
    await userEvent.click(canvas.getByRole("button", { name: "Continue" }));

    const modal = within(document.body);
    await userEvent.click(await modal.findByRole("button", { name: "Cancel" }));

    await waitFor(() =>
      expect(modal.queryByRole("heading", { name: "Change the victim?" })).toBeNull(),
    );
    await expect(await canvas.findByText("Julia Fox")).toBeVisible();
    await expect(args.onNext).not.toHaveBeenCalled();
  },
};

export const ChangeVictimWithoutCards: StoryObj<typeof VictimStep> = {
  args: { ...reportedForJulia, transactions: [transfer], onNext: fn() },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, canvas, userEvent }) => {
    await pickNicolas({ canvas, userEvent });
    await userEvent.click(canvas.getByRole("button", { name: "Continue" }));

    await expect(args.onNext).toHaveBeenCalledWith({ victimAccountMembershipId: "member-2" });
    await expect(within(document.body).queryByText("Change the victim?")).toBeNull();
  },
};

export const KeepVictim: StoryObj<typeof VictimStep> = {
  args: { ...reportedForJulia, transactions: [card, transfer], onNext: fn() },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, canvas, userEvent }) => {
    await expect(
      canvas.getByRole("heading", { name: "Choose who this report is for" }),
    ).toBeVisible();
    await expect(canvas.getByText("Are you reporting for yourself?")).toBeVisible();

    await pickNicolas({ canvas, userEvent });
    await userEvent.click(canvas.getByText("Yes"));
    await userEvent.click(canvas.getByRole("button", { name: "Continue" }));

    await expect(args.onNext).toHaveBeenCalledWith({ victimAccountMembershipId: "member-1" });
    await expect(within(document.body).queryByText("Change the victim?")).toBeNull();
  },
};

export const SearchMembers: StoryObj<typeof VictimStep> = {
  args: {
    currentAccountMembership: asOperator,
    accountMemberships,
    transactions: [],
    values: {},
    onNext: fn(),
  },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      await canvas.findByRole("button", { name: /Who are you reporting for\?/ }),
    );

    const list = within(document.body);
    const phoneNumber = await list.findByText("+33 6 98 76 54 32");
    await waitFor(() => expect(phoneNumber).toBeVisible());

    await userEvent.type(list.getByPlaceholderText("Search for a member"), "Ada");

    await waitFor(() => expect(list.queryByRole("option", { name: /Nicolas Saison/ })).toBeNull());
    await expect(list.getByRole("option", { name: "Ada Lovelace" })).toBeVisible();

    await userEvent.clear(list.getByPlaceholderText("Search for a member"));
    await userEvent.type(list.getByPlaceholderText("Search for a member"), "+33 6 98 76 54 32");

    await expect(await list.findByRole("option", { name: /Nicolas Saison/ })).toBeVisible();

    await userEvent.clear(list.getByPlaceholderText("Search for a member"));
    await userEvent.type(list.getByPlaceholderText("Search for a member"), "+33698765432");

    await expect(await list.findByRole("option", { name: /Nicolas Saison/ })).toBeVisible();
  },
};

const membersLoadError = "We couldn't load the account members. Try again.";

const membersFailed = {
  accountMemberships: [],
  accountMembershipsLoadFailed: true,
  transactions: [],
  values: {},
};

export const MembersLoadError: StoryObj<typeof VictimStep> = {
  args: {
    ...membersFailed,
    currentAccountMembership: asMember,
    onRetryAccountMemberships: fn(),
    onNext: fn(),
  },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.queryByText(membersLoadError)).toBeNull();

    await userEvent.click(canvas.getByText("No"));

    const alert = canvas.getByRole("alert");
    await expect(alert).toHaveTextContent(membersLoadError);
    await expect(canvas.queryByRole("button", { name: /Who are you reporting for\?/ })).toBeNull();

    await userEvent.click(canvas.getByRole("button", { name: "Continue" }));
    await expect(alert).toHaveFocus();
    await expect(args.onNext).not.toHaveBeenCalled();

    await userEvent.click(within(alert).getByRole("button", { name: "Try again" }));
    await expect(args.onRetryAccountMemberships).toHaveBeenCalledTimes(1);

    await userEvent.click(canvas.getByText("Yes"));
    await expect(canvas.queryByText(membersLoadError)).toBeNull();

    await userEvent.click(canvas.getByRole("button", { name: "Continue" }));
    await expect(args.onNext).toHaveBeenCalledWith({ victimAccountMembershipId: "member-1" });
  },
};

export const OperatorMembersLoadError: StoryObj<typeof VictimStep> = {
  args: {
    ...membersFailed,
    currentAccountMembership: asOperator,
    onRetryAccountMemberships: fn(),
    onNext: fn(),
  },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, canvas, userEvent }) => {
    const alert = canvas.getByRole("alert");
    await expect(alert).toHaveTextContent(membersLoadError);
    await expect(canvas.queryByRole("button", { name: /Who are you reporting for\?/ })).toBeNull();

    await userEvent.click(canvas.getByRole("button", { name: "Continue" }));
    await expect(alert).toHaveFocus();
    await expect(args.onNext).not.toHaveBeenCalled();
  },
};

export const MembersLoadErrorWithASavedVictim: StoryObj<typeof VictimStep> = {
  args: {
    currentAccountMembership: asOperator,
    accountMemberships,
    accountMembershipsLoadFailed: true,
    transactions: [],
    values: { victimAccountMembershipId: "member-2" },
    onNext: fn(),
  },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, canvas, userEvent }) => {
    const alert = canvas.getByRole("alert");
    await expect(alert).toHaveTextContent(membersLoadError);
    await expect(within(alert).queryByRole("button")).toBeNull();

    await userEvent.click(canvas.getByRole("button", { name: "Continue" }));
    await expect(args.onNext).not.toHaveBeenCalled();
  },
};

const ReloadableMembers = ({
  initiallyFailed = true,
  ...args
}: Props & { initiallyFailed?: boolean }) => {
  const [failed, setFailed] = useState(initiallyFailed);

  return (
    <>
      <LakeButton mode="secondary" onPress={() => setFailed(false)}>
        Load the members
      </LakeButton>

      <LakeButton mode="secondary" onPress={() => setFailed(true)}>
        Fail the load
      </LakeButton>

      {render({
        ...args,
        accountMemberships: failed ? [] : accountMemberships,
        accountMembershipsLoadFailed: failed,
        onRetryAccountMemberships: () => setFailed(false),
      })}
    </>
  );
};

const memberSelect = /Who are you reporting for\?/;

export const RetryHidesTheErrors: StoryObj<typeof VictimStep> = {
  args: { ...membersFailed, currentAccountMembership: asOperator, onNext: fn() },
  parameters: { a11y: { test: "off" } },
  render: args => <ReloadableMembers {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Continue" }));
    await userEvent.click(
      within(canvas.getByRole("alert")).getByRole("button", { name: "Try again" }),
    );

    const select = await canvas.findByRole("button", { name: memberSelect });
    await expect(select).toBeVisible();
    await expect(select).toHaveFocus();
    await expect(canvas.queryByText("Select who you're reporting for.")).toBeNull();
    await expect(args.onNext).not.toHaveBeenCalled();
  },
};

export const RetryAfterALaterFailureFocusesTheMemberSelect: StoryObj<typeof VictimStep> = {
  args: { ...membersFailed, currentAccountMembership: asMember, onNext: fn() },
  parameters: { a11y: { test: "off" } },
  render: args => <ReloadableMembers {...args} initiallyFailed={false} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Fail the load" }));
    await userEvent.click(canvas.getByText("No"));
    await userEvent.click(
      within(canvas.getByRole("alert")).getByRole("button", { name: "Try again" }),
    );

    await expect(await canvas.findByRole("button", { name: memberSelect })).toHaveFocus();
  },
};

export const FailureAfterContinueFocusesTheLoadError: StoryObj<typeof VictimStep> = {
  args: { ...membersFailed, currentAccountMembership: asOperator, onNext: fn() },
  parameters: { a11y: { test: "off" } },
  render: args => <ReloadableMembers {...args} initiallyFailed={false} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Continue" }));
    await expect(canvas.getByRole("button", { name: memberSelect })).toHaveFocus();

    await fireEvent.click(canvas.getByRole("button", { name: "Fail the load" }));

    await expect(await canvas.findByRole("alert")).toHaveFocus();
  },
};

export const LoadWithoutRetryKeepsTheFocus: StoryObj<typeof VictimStep> = {
  args: { ...membersFailed, currentAccountMembership: asOperator, onNext: fn() },
  parameters: { a11y: { test: "off" } },
  render: args => <ReloadableMembers {...args} />,
  play: async ({ canvas, userEvent }) => {
    const load = canvas.getByRole("button", { name: "Load the members" });
    await userEvent.click(load);

    await expect(await canvas.findByRole("button", { name: memberSelect })).toBeVisible();
    await expect(load).toHaveFocus();
  },
};

export const ReportForThemselvesOnlyWhileMembersFailed: StoryObj<typeof VictimStep> = {
  args: {
    ...membersFailed,
    currentAccountMembership: asMember,
    canReportForOthers: false,
    onNext: fn(),
  },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByText("Julia Fox")).toBeVisible();
    await expect(canvas.queryByText(membersLoadError)).toBeNull();

    await userEvent.click(canvas.getByRole("button", { name: "Continue" }));
    await expect(args.onNext).toHaveBeenCalledWith({ victimAccountMembershipId: "member-1" });
  },
};

const reportingForThemselvesOnly = {
  currentAccountMembership: asMember,
  canReportForOthers: false,
  accountMemberships,
};

export const ReportForThemselvesOnly: StoryObj<typeof VictimStep> = {
  args: { ...reportingForThemselvesOnly, transactions: [], values: {}, onNext: fn() },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, canvas, userEvent }) => {
    await expect(
      canvas.getByRole("heading", { name: "Confirm who this report is for" }),
    ).toBeVisible();
    await expect(canvas.getByText("You are reporting for")).toBeVisible();
    await expect(canvas.getByText("Julia Fox")).toBeVisible();
    await expect(
      canvas.getByRole("img", { name: "You can only report for yourself." }),
    ).toBeVisible();
    await expect(canvas.queryByText("Are you reporting for yourself?")).toBeNull();
    await expect(canvas.queryByRole("button", { name: /Who are you reporting for\?/ })).toBeNull();

    await userEvent.click(canvas.getByRole("button", { name: "Continue" }));

    await expect(args.onNext).toHaveBeenCalledWith({ victimAccountMembershipId: "member-1" });
  },
};

export const ReportForThemselvesOnlyAfterAnotherVictim: StoryObj<typeof VictimStep> = {
  args: {
    ...reportingForThemselvesOnly,
    transactions: [card],
    values: { victimAccountMembershipId: "member-2" },
    onNext: fn(),
  },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Continue" }));

    const modal = within(document.body);
    await userEvent.click(await modal.findByRole("button", { name: "Cancel" }));

    await waitFor(() =>
      expect(modal.queryByRole("heading", { name: "Change the victim?" })).toBeNull(),
    );
    await expect(canvas.getByText("Julia Fox")).toBeVisible();
    await expect(args.onNext).not.toHaveBeenCalled();

    await userEvent.click(canvas.getByRole("button", { name: "Continue" }));
    await userEvent.click(await modal.findByRole("button", { name: "Change victim" }));

    await expect(args.onNext).toHaveBeenCalledWith({ victimAccountMembershipId: "member-1" });
  },
};

export const OperatorWithoutTheRight: StoryObj<typeof VictimStep> = {
  args: {
    currentAccountMembership: asOperator,
    canReportForOthers: false,
    accountMemberships,
    transactions: [],
    values: {},
    onNext: fn(),
  },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, canvas, userEvent }) => {
    await expect(
      canvas.getByRole("heading", { name: "Choose who this report is for" }),
    ).toBeVisible();

    await userEvent.click(
      await canvas.findByRole("button", { name: /Who are you reporting for\?/ }),
    );
    await userEvent.click(within(document.body).getByRole("option", { name: /Nicolas Saison/ }));
    await userEvent.click(canvas.getByRole("button", { name: "Continue" }));

    await expect(args.onNext).toHaveBeenCalledWith({ victimAccountMembershipId: "member-2" });
  },
};

export const MissingAnswer: StoryObj<typeof VictimStep> = {
  args: {
    currentAccountMembership: asMember,
    accountMemberships,
    transactions: [],
    values: {},
    onNext: fn(),
  },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, canvas, userEvent }) => {
    const next = canvas.getByRole("button", { name: "Continue" });
    await expect(next).toBeEnabled();

    await userEvent.click(next);

    await expect(await canvas.findByText("Select Yes or No.")).toBeVisible();
    await expect(canvas.getByText("Yes").closest('[tabindex="0"]')).toHaveFocus();
    await expect(args.onNext).not.toHaveBeenCalled();

    await userEvent.click(canvas.getByText("No"));

    await expect(canvas.queryByText("Select Yes or No.")).toBeNull();
    await expect(
      await canvas.findByRole("button", { name: /Who are you reporting for\?/ }),
    ).toBeVisible();
    await expect(canvas.queryByText("Select who you're reporting for.")).toBeNull();

    await userEvent.click(canvas.getByText("Yes"));

    await userEvent.click(next);

    await expect(args.onNext).toHaveBeenCalledWith({ victimAccountMembershipId: "member-1" });
  },
};

export const MissingMember: StoryObj<typeof VictimStep> = {
  args: {
    currentAccountMembership: asMember,
    accountMemberships,
    transactions: [],
    values: {},
    onNext: fn(),
  },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("No"));
    await userEvent.click(canvas.getByRole("button", { name: "Continue" }));

    await expect(await canvas.findByText("Select who you're reporting for.")).toBeVisible();
    await expect(canvas.queryByText("Select Yes or No.")).toBeNull();
    await expect(canvas.getByRole("button", { name: /Who are you reporting for\?/ })).toHaveFocus();
    await expect(args.onNext).not.toHaveBeenCalled();
  },
};

export const OperatorMissingMember: StoryObj<typeof VictimStep> = {
  args: {
    currentAccountMembership: asOperator,
    accountMemberships,
    transactions: [],
    values: {},
    onNext: fn(),
  },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, canvas, userEvent }) => {
    await expect(
      canvas.getByRole("button", { name: /Who are you reporting for\?/ }),
    ).not.toHaveFocus();

    await userEvent.click(canvas.getByRole("button", { name: "Continue" }));

    await expect(await canvas.findByText("Select who you're reporting for.")).toBeVisible();
    await expect(canvas.getByRole("button", { name: /Who are you reporting for\?/ })).toHaveFocus();
    await expect(args.onNext).not.toHaveBeenCalled();

    await userEvent.click(
      await canvas.findByRole("button", { name: /Who are you reporting for\?/ }),
    );
    await userEvent.click(within(document.body).getByRole("option", { name: /Ada Lovelace/ }));

    await expect(canvas.queryByText("Select who you're reporting for.")).toBeNull();

    await userEvent.click(canvas.getByRole("button", { name: "Continue" }));

    await expect(args.onNext).toHaveBeenCalledWith({ victimAccountMembershipId: "member-3" });
  },
};

export const MissingMemberAfterUnlistedVictim: StoryObj<typeof VictimStep> = {
  args: {
    currentAccountMembership: asMember,
    accountMemberships,
    transactions: [],
    values: { victimAccountMembershipId: "member-9" },
    onNext: fn(),
  },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Continue" }));

    await expect(await canvas.findByText("Select who you're reporting for.")).toBeVisible();
    await expect(args.onNext).not.toHaveBeenCalled();
  },
};

export const CancelVictimChangeWithoutPreviousVictim: StoryObj<typeof VictimStep> = {
  args: {
    currentAccountMembership: asOperator,
    accountMemberships,
    transactions: [card],
    values: {},
    onNext: fn(),
  },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(
      await canvas.findByRole("button", { name: /Who are you reporting for\?/ }),
    );
    await userEvent.click(within(document.body).getByRole("option", { name: /Nicolas Saison/ }));
    await userEvent.click(canvas.getByRole("button", { name: "Continue" }));

    const modal = within(document.body);
    await userEvent.click(await modal.findByRole("button", { name: "Cancel" }));

    await waitFor(() =>
      expect(modal.queryByRole("heading", { name: "Change the victim?" })).toBeNull(),
    );
    await expect(canvas.queryByText("Select who you're reporting for.")).toBeNull();
    await expect(args.onNext).not.toHaveBeenCalled();
  },
};
