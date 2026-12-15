import { describe, expect, test } from "vitest";
import { getBlockCardsArticleUrl, getCardActions, toCardValues } from "../fraudReport/card";

describe("getBlockCardsArticleUrl", () => {
  test.each(["en", "de"] as const)("links %s to the English article", language => {
    expect(getBlockCardsArticleUrl(language)).toBe(
      "https://support.swan.io/hc/en-150/articles/18538920070045",
    );
  });

  test.each(["es", "fi", "fr", "it", "nl", "pt"] as const)(
    "links %s to its own translation",
    language => {
      expect(getBlockCardsArticleUrl(language)).toBe(
        `https://support.swan.io/hc/${language}/articles/18538920070045`,
      );
    },
  );
});

describe("getCardActions", () => {
  test("selects the actions answered yes", () => {
    expect(getCardActions({ hasContactedMerchant: true, hasFiledPoliceComplaint: true })).toEqual([
      "Merchant",
      "Police",
    ]);
  });

  test("selects the bank or recipient when it was contacted", () => {
    expect(
      getCardActions({
        hasContactedMerchant: undefined,
        hasContactedBankOrBeneficiary: true,
        hasFiledPoliceComplaint: true,
      }),
    ).toEqual(["BankOrBeneficiary", "Police"]);
  });

  test("selects nothing for actions answered no or not answered", () => {
    expect(
      getCardActions({ hasContactedMerchant: false, hasFiledPoliceComplaint: undefined }),
    ).toEqual([]);
  });
});

describe("toCardValues", () => {
  test("sends the noticed date and the selected actions when the card was lost or stolen", () => {
    expect(
      toCardValues({
        isLostOrStolen: true,
        lostOrStolenNoticedAt: "2026-10-21",
        actions: ["Merchant", "Police"],
      }),
    ).toEqual({
      isLostOrStolen: true,
      lostOrStolenNoticedAt: "2026-10-21",
      hasContactedMerchant: true,
      hasFiledPoliceComplaint: true,
    });
  });

  test("sends the bank or recipient when it is selected", () => {
    expect(
      toCardValues({
        isLostOrStolen: false,
        lostOrStolenNoticedAt: undefined,
        actions: ["BankOrBeneficiary"],
      }).hasContactedBankOrBeneficiary,
    ).toBe(true);
  });

  test.each([false, undefined])(
    "clears the noticed date when lost or stolen is %s",
    isLostOrStolen => {
      expect(
        toCardValues({ isLostOrStolen, lostOrStolenNoticedAt: "2026-10-21", actions: [] })
          .lostOrStolenNoticedAt,
      ).toBeUndefined();
    },
  );

  test("leaves an unselected action empty instead of sending false", () => {
    expect(
      toCardValues({ isLostOrStolen: undefined, lostOrStolenNoticedAt: undefined, actions: [] }),
    ).toEqual({
      isLostOrStolen: undefined,
      lostOrStolenNoticedAt: undefined,
      hasContactedMerchant: undefined,
      hasFiledPoliceComplaint: undefined,
    });
  });
});
