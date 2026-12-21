import { pushUnsafe, replaceUnsafe } from "@zoontek/chicane";

// Each entry of the report keeps its position in `history.state`, from 0 for the report's first
// entry, so leaving can go back to it: the browser gives no position of its own
const POSITION_KEY = "fraudReportPosition";
const DOCUMENT_KEY = "fraudReportDocument";

// A reload keeps the entries' state, but going back to an entry from before it loads that page
// again, with no popstate: positions only count within the document that wrote them
const documentId = Math.random().toString(36).slice(2);

// Leaves anyway when the popstate of `history.go` doesn't come: the browser keeps about 50
// entries, and drops the report's first one after that many pushes. A page busy for longer than
// this would see the report's first entry come back after the app left: keep it long
const GO_BACK_TIMEOUT_MS = 3000;

const readState = (): Record<string, unknown> => {
  const state: unknown = window.history.state;
  return typeof state === "object" && state != null ? (state as Record<string, unknown>) : {};
};

export const getReportPosition = (): number | undefined => {
  const state = readState();
  const position = state[POSITION_KEY];
  return state[DOCUMENT_KEY] === documentId && typeof position === "number" ? position : undefined;
};

// Without a URL, `replaceState` keeps the entry's URL, and chicane doesn't see the change
export const setReportPosition = (position: number) => {
  window.history.replaceState(
    { ...readState(), [POSITION_KEY]: position, [DOCUMENT_KEY]: documentId },
    "",
  );
};

// Back or Forward to an entry without a position can't tell where it is: it counts as the
// first, so leaving never goes back past the report. Listen in the capture phase, so the entry
// has its position before chicane's own listener lets the app render the URL
export const listenToReportTraversals = () => {
  const onPopState = () => {
    if (getReportPosition() == null) {
      setReportPosition(0);
    }
  };

  window.addEventListener("popstate", onPopState, { capture: true });
  return () => window.removeEventListener("popstate", onPopState, { capture: true });
};

// `current` stands for the entry's position when its state lost it
export const pushReportUrl = (url: string, current: number) => {
  const position = getReportPosition() ?? current;
  const from = window.location.href;
  pushUnsafe(url);

  // An app's blocker can refuse the push
  if (window.location.href !== from) {
    setReportPosition(position + 1);
  }
};

export const replaceReportUrl = (url: string) => {
  const position = getReportPosition();
  replaceUnsafe(url);

  if (position != null) {
    setReportPosition(position);
  }
};

// Goes back to the report's first entry, then calls `onBack` there, so the app's onExit replaces
// it and no step entry is left behind. On the first entry, or outside a report, calls it at once.
// The capture phase calls `onBack` before chicane's listener lets the app render the first entry.
// Any popstate ends the wait: a Back from the user while `history.go` runs calls `onBack` on the
// entry it reaches, which may not be the first. Returns a stop that drops the wait without
// calling `onBack`
export const goBackToReportStart = (onBack: () => void): (() => void) => {
  const position = getReportPosition();

  if (position == null || position <= 0) {
    onBack();
    return () => {};
  }

  const stop = () => {
    window.removeEventListener("popstate", done, { capture: true });
    clearTimeout(timeout);
  };

  const done = () => {
    stop();
    onBack();
  };

  const timeout = setTimeout(done, GO_BACK_TIMEOUT_MS);
  window.addEventListener("popstate", done, { capture: true });
  window.history.go(-position);
  return stop;
};
