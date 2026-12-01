import { describe, expect, test } from "vitest";
import { getTransferActions, toTransferValues } from "../fraudReport/transfer";

describe("getTransferActions", () => {
  test("selects the actions answered yes", () => {
    expect(
      getTransferActions({ hasContactedBankOrBeneficiary: true, hasFiledPoliceComplaint: true }),
    ).toEqual(["BankOrBeneficiary", "Police"]);
  });

  test("selects nothing for actions answered no or not answered", () => {
    expect(
      getTransferActions({
        hasContactedBankOrBeneficiary: false,
        hasFiledPoliceComplaint: undefined,
      }),
    ).toEqual([]);
  });
});

describe("toTransferValues", () => {
  test("sends the selected actions as yes", () => {
    expect(toTransferValues(["BankOrBeneficiary", "Police"])).toEqual({
      hasContactedBankOrBeneficiary: true,
      hasFiledPoliceComplaint: true,
    });
  });

  test("leaves an unselected action empty instead of sending false", () => {
    expect(toTransferValues(["Police"])).toEqual({
      hasContactedBankOrBeneficiary: undefined,
      hasFiledPoliceComplaint: true,
    });
    expect(toTransferValues([])).toEqual({
      hasContactedBankOrBeneficiary: undefined,
      hasFiledPoliceComplaint: undefined,
    });
  });
});
