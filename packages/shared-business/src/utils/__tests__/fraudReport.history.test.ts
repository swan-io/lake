import { pushUnsafe, replaceUnsafe } from "@zoontek/chicane";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import {
  getReportPosition,
  goBackToReportStart,
  listenToReportTraversals,
  pushReportUrl,
  replaceReportUrl,
  setReportPosition,
} from "../fraudReport/history";

// Stands for chicane's listener, registered first: in a browser the app renders the URL from
// there, before any later listener runs
const listenFirst = (listener: () => void) => {
  window.addEventListener("popstate", listener);
  return () => window.removeEventListener("popstate", listener);
};

const popState = () => window.dispatchEvent(new PopStateEvent("popstate"));

beforeEach(() => {
  replaceUnsafe("/fraud-report");
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
});

describe("report position", () => {
  test("reads the position the report wrote on the entry", () => {
    setReportPosition(2);

    expect(getReportPosition()).toBe(2);
  });

  test("ignores a position another document wrote, as before a reload", () => {
    window.history.replaceState({ fraudReportPosition: 2, fraudReportDocument: "other" }, "");

    expect(getReportPosition()).toBeUndefined();
  });

  test("keeps the entry's position through a replace, and adds one with a push", () => {
    setReportPosition(1);

    replaceReportUrl("/fraud-report/incident");
    expect(getReportPosition()).toBe(1);

    pushReportUrl("/fraud-report/fraudster", 0);
    expect(getReportPosition()).toBe(2);
  });

  test("counts from the known position when the entry lost it", () => {
    pushReportUrl("/fraud-report/incident", 3);

    expect(getReportPosition()).toBe(4);
  });

  test("doesn't count a push that didn't happen", () => {
    setReportPosition(1);
    // As when an app's blocker refuses it
    vi.spyOn(window.history, "pushState").mockImplementation(() => {});

    pushReportUrl("/fraud-report/fraudster", 1);

    expect(getReportPosition()).toBe(1);
  });
});

describe("Back and Forward", () => {
  test("give an entry without a position the first, before the app renders it", () => {
    const seen: (number | undefined)[] = [];
    const stopFirst = listenFirst(() => seen.push(getReportPosition()));
    const stop = listenToReportTraversals();

    popState();

    stop();
    stopFirst();
    expect(seen).toEqual([0]);
  });

  test("keep the position an entry has", () => {
    setReportPosition(3);
    const stop = listenToReportTraversals();

    popState();

    stop();
    expect(getReportPosition()).toBe(3);
  });
});

describe("goBackToReportStart", () => {
  test("calls back at once on the report's first entry, or outside a report", () => {
    const go = vi.spyOn(window.history, "go");
    const onBack = vi.fn();

    goBackToReportStart(onBack);
    setReportPosition(0);
    goBackToReportStart(onBack);

    expect(onBack).toHaveBeenCalledTimes(2);
    expect(go).not.toHaveBeenCalled();
  });

  test("goes back to the first entry, and calls back before the app renders it", () => {
    pushUnsafe("/fraud-report/incident");
    setReportPosition(3);
    const go = vi.spyOn(window.history, "go").mockImplementation(() => {});
    const calls: string[] = [];
    const stopFirst = listenFirst(() => calls.push("app"));

    goBackToReportStart(() => calls.push("back"));

    expect(go).toHaveBeenCalledWith(-3);
    expect(calls).toEqual([]);
    popState();
    popState();
    stopFirst();
    expect(calls).toEqual(["back", "app", "app"]);
  });

  test("calls back neither on the popstate nor after the delay once stopped", () => {
    vi.useFakeTimers();
    setReportPosition(2);
    vi.spyOn(window.history, "go").mockImplementation(() => {});
    const onBack = vi.fn();

    const stop = goBackToReportStart(onBack);
    stop();
    popState();
    vi.advanceTimersByTime(3000);

    expect(onBack).not.toHaveBeenCalled();
  });

  test("calls back once the popstate is late, as past the start of the history", () => {
    vi.useFakeTimers();
    setReportPosition(2);
    vi.spyOn(window.history, "go").mockImplementation(() => {});
    const onBack = vi.fn();

    goBackToReportStart(onBack);
    vi.advanceTimersByTime(2999);
    expect(onBack).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(onBack).toHaveBeenCalledTimes(1);

    popState();
    expect(onBack).toHaveBeenCalledTimes(1);
  });
});
