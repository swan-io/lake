import { Option } from "@bloodyowl/boxed";
import { describe, expect, test } from "vitest";
import { createFakeTransaction } from "../fraudReport/fakeApi";
import {
  FraudReportAccountMembership,
  getInitialVictimChoice,
  getOtherAccountMemberships,
  getSelectedAccountMembershipId,
  getVictimAccountMembershipId,
  getVictimChange,
  VictimAnswer,
} from "../fraudReport/victim";

const julia: FraudReportAccountMembership = { id: "member-1", name: "Julia Fox" };
const nicolas: FraudReportAccountMembership = { id: "member-2", name: "Nicolas Saison" };
const ada: FraudReportAccountMembership = { id: "member-3", name: "Ada Lovelace" };

const accountMemberships = [julia, nicolas, ada];
const asMember = Option.Some(julia);
const asOperator = Option.None<FraudReportAccountMembership>();

const choiceOf = (answer: VictimAnswer | undefined, selectedId: string | undefined) => ({
  answer: Option.fromUndefined(answer),
  selectedId: Option.fromUndefined(selectedId),
});

describe("getOtherAccountMemberships", () => {
  test("leaves the current member out of the picker", () => {
    expect(
      getOtherAccountMemberships({ currentAccountMembership: asMember, accountMemberships }),
    ).toEqual([nicolas, ada]);
  });

  test("lists every member for an operator", () => {
    expect(
      getOtherAccountMemberships({ currentAccountMembership: asOperator, accountMemberships }),
    ).toEqual(accountMemberships);
  });
});

describe("getInitialVictimChoice", () => {
  test("starts a member who hasn't chosen yet on reporting for themselves", () => {
    const choice = getInitialVictimChoice({
      currentAccountMembership: asMember,
      victimAccountMembershipId: undefined,
    });

    expect(choice.answer.toUndefined()).toBe("Myself");

    expect(
      getVictimAccountMembershipId({
        currentAccountMembership: asMember,
        accountMemberships,
        canReportForOthers: true,
        choice,
      }).toUndefined(),
    ).toBe("member-1");
  });

  test.each([
    {
      name: "the member themselves",
      victimAccountMembershipId: "member-1",
      answer: "Myself",
      victim: "member-1",
    },
    {
      name: "another member",
      victimAccountMembershipId: "member-2",
      answer: "SomeoneElse",
      victim: "member-2",
    },
    {
      name: "a member no longer listed",
      victimAccountMembershipId: "member-9",
      answer: "SomeoneElse",
      victim: undefined,
    },
  ])(
    "gives back $name when a member comes back",
    ({ victimAccountMembershipId, answer, victim }) => {
      const choice = getInitialVictimChoice({
        currentAccountMembership: asMember,
        victimAccountMembershipId,
      });

      expect(choice.answer.toUndefined()).toBe(answer);

      expect(
        getVictimAccountMembershipId({
          currentAccountMembership: asMember,
          accountMemberships,
          canReportForOthers: true,
          choice,
        }).toUndefined(),
      ).toBe(victim);
    },
  );

  test.each([
    { name: "nothing chosen yet", victimAccountMembershipId: undefined, victim: undefined },
    { name: "a listed member", victimAccountMembershipId: "member-1", victim: "member-1" },
    { name: "a member no longer listed", victimAccountMembershipId: "member-9", victim: undefined },
  ])(
    "gives back $name when an operator comes back, with no answer",
    ({ victimAccountMembershipId, victim }) => {
      const choice = getInitialVictimChoice({
        currentAccountMembership: asOperator,
        victimAccountMembershipId,
      });

      expect(choice.answer.isNone()).toBe(true);

      expect(
        getVictimAccountMembershipId({
          currentAccountMembership: asOperator,
          accountMemberships,
          canReportForOthers: true,
          choice,
        }).toUndefined(),
      ).toBe(victim);
    },
  );
});

describe("getSelectedAccountMembershipId", () => {
  test.each([
    { name: "another listed member", selectedId: "member-2", shown: "member-2" },
    { name: "the member themselves", selectedId: "member-1", shown: undefined },
  ])("shows $name in a member's picker", ({ selectedId, shown }) => {
    expect(
      getSelectedAccountMembershipId({
        currentAccountMembership: asMember,
        accountMemberships,
        choice: choiceOf("SomeoneElse", selectedId),
      }).toUndefined(),
    ).toBe(shown);
  });

  test("drops a pick once the member leaves the list", () => {
    const choice = choiceOf("SomeoneElse", "member-2");

    expect(
      getSelectedAccountMembershipId({
        currentAccountMembership: asMember,
        accountMemberships,
        choice,
      }).toUndefined(),
    ).toBe("member-2");

    expect(
      getSelectedAccountMembershipId({
        currentAccountMembership: asMember,
        accountMemberships: [julia, ada],
        choice,
      }).toUndefined(),
    ).toBeUndefined();
  });
});

describe("getVictimAccountMembershipId", () => {
  test.each([
    { name: "no answer", answer: undefined, selectedId: "member-2", victim: undefined },
    { name: "Myself", answer: "Myself", selectedId: "member-2", victim: "member-1" },
    {
      name: "SomeoneElse with a member picked",
      answer: "SomeoneElse",
      selectedId: "member-2",
      victim: "member-2",
    },
    {
      name: "SomeoneElse with no member picked",
      answer: "SomeoneElse",
      selectedId: undefined,
      victim: undefined,
    },
    {
      name: "SomeoneElse with a member no longer listed",
      answer: "SomeoneElse",
      selectedId: "member-9",
      victim: undefined,
    },
  ] as const)("gives the victim for a member answering $name", ({ answer, selectedId, victim }) => {
    expect(
      getVictimAccountMembershipId({
        currentAccountMembership: asMember,
        accountMemberships,
        canReportForOthers: true,
        choice: choiceOf(answer, selectedId),
      }).toUndefined(),
    ).toBe(victim);
  });

  test.each([
    { name: "no answer", answer: undefined, selectedId: undefined },
    { name: "SomeoneElse with a member picked", answer: "SomeoneElse", selectedId: "member-2" },
  ] as const)(
    "gives the member themselves when they can't report for others, with $name",
    ({ answer, selectedId }) => {
      expect(
        getVictimAccountMembershipId({
          currentAccountMembership: asMember,
          accountMemberships,
          canReportForOthers: false,
          choice: choiceOf(answer, selectedId),
        }).toUndefined(),
      ).toBe("member-1");
    },
  );

  test.each([
    { name: "a member picked", selectedId: "member-2", victim: "member-2" },
    { name: "no member picked", selectedId: undefined, victim: undefined },
    { name: "a member no longer listed", selectedId: "member-9", victim: undefined },
  ])("gives the victim for an operator with $name", ({ selectedId, victim }) => {
    expect(
      getVictimAccountMembershipId({
        currentAccountMembership: asOperator,
        accountMemberships,
        canReportForOthers: true,
        choice: choiceOf(undefined, selectedId),
      }).toUndefined(),
    ).toBe(victim);
  });

  test("lets an operator pick a member even without the right to report for others", () => {
    expect(
      getVictimAccountMembershipId({
        currentAccountMembership: asOperator,
        accountMemberships,
        canReportForOthers: false,
        choice: choiceOf(undefined, "member-2"),
      }).toUndefined(),
    ).toBe("member-2");
  });
});

describe("getVictimChange", () => {
  const card = createFakeTransaction("card-1", "CardOutDebit");
  const transfer = createFakeTransaction("transfer-1", "SepaCreditTransferOut");

  test("removes the card transactions when the victim changes", () => {
    expect(
      getVictimChange({
        transactions: [card, transfer],
        previousVictimAccountMembershipId: "member-1",
        victimAccountMembershipId: "member-2",
      }),
    ).toEqual({ changed: true, removed: [card], kept: [transfer] });
  });

  test("removes nothing when the victim stays the same", () => {
    expect(
      getVictimChange({
        transactions: [card, transfer],
        previousVictimAccountMembershipId: "member-1",
        victimAccountMembershipId: "member-1",
      }),
    ).toEqual({ changed: false, removed: [], kept: [card, transfer] });
  });

  test("removes the card transactions when the previous victim isn't known", () => {
    expect(
      getVictimChange({
        transactions: [card, transfer],
        previousVictimAccountMembershipId: undefined,
        victimAccountMembershipId: "member-2",
      }),
    ).toEqual({ changed: true, removed: [card], kept: [transfer] });
  });
});
