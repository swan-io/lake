import { Future, Option, Result } from "@bloodyowl/boxed";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { pushUnsafe, replaceUnsafe, useBlocker, useLocation } from "@zoontek/chicane";
import { useState } from "react";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { useFraudReportFlow } from "../../../hooks/useFraudReportFlow";
import type { FraudReportApi } from "../../../utils/fraudReport/api";
import {
  createFakeFraudReportApi,
  createFakeTransaction,
} from "../../../utils/fraudReport/fakeApi";
import { parseFraudReportUrlPath } from "../../../utils/fraudReport/routing";
import type { FraudReportCase } from "../../../utils/fraudReport/types";
import { FraudReport, FraudReportFlow } from "../FraudReport";

afterEach(() => {
  cleanup();
});

type UploadApi = Pick<FraudReportApi, "generateUpload" | "uploadFile" | "removeFile">;

// An upload that ends only when the test calls `endUpload`
const createUploadApi = (fake: ReturnType<typeof createFakeFraudReportApi>) => {
  let endUpload = () => {};

  const api: UploadApi = {
    generateUpload: () =>
      Future.make(resolve => {
        endUpload = () =>
          resolve(
            Result.Ok({ id: "police", upload: { url: "https://example.org/upload", fields: [] } }),
          );
      }),
    uploadFile: fake.uploadFile,
    removeFile: fake.removeFile,
  };

  return { api, endUpload: () => endUpload() };
};

const renderReport = () => {
  const fake = createFakeFraudReportApi({
    transactions: [{ id: "transfer-1", accountId: "account-1", type: "SepaCreditTransferOut" }],
    accountMemberships: [{ id: "member-1", accountId: "account-1" }],
  });
  const upload = createUploadApi(fake);
  const flowRef: { current: FraudReportFlow | null } = { current: null };

  const Report = ({ shown = true }: { shown?: boolean }) => {
    const flow = useFraudReportFlow({ api: fake, onExit: () => {}, canReportForOthers: true });
    flowRef.current = flow;

    // The earlier steps use browser APIs jsdom lacks: the flow is walked to Documents unrendered
    return !shown || flow.step !== "Documents" ? null : (
      <FraudReport
        flow={flow}
        api={upload.api}
        accountMemberships={[]}
        currentAccountMembership={Option.None()}
        renderPicker={() => null}
      />
    );
  };

  const { rerender } = render(<Report />);

  const getFlow = () => {
    if (flowRef.current == null) {
      throw new Error("The flow isn't rendered");
    }
    return flowRef.current;
  };

  return {
    getFlow,
    endUpload: () => act(() => upload.endUpload()),
    hideReport: () => rerender(<Report shown={false} />),
  };
};

const walkToDocuments = async (getFlow: () => FraudReportFlow) => {
  const next = (values = {}) => act(() => getFlow().next(values));

  next();
  next({ victimAccountMembershipId: "member-1" });
  next({ transactions: [createFakeTransaction("transfer-1", "SepaCreditTransferOut")] });
  next({
    reportedReason: "Unauthorized",
    reportedTypology: "Other",
    description: "Payments I didn't make",
  });
  next();
  await waitFor(() => expect(getFlow().step).toBe("Documents"));
};

const uploadPoliceReport = async (getFlow: () => FraudReportFlow) => {
  const inputs = document.querySelectorAll<HTMLInputElement>('input[type="file"]');
  expect(inputs).toHaveLength(2);
  fireEvent.change(inputs[0] as HTMLInputElement, {
    target: { files: [new File(["report"], "report.pdf", { type: "application/pdf" })] },
  });
  await waitFor(() => expect(getFlow().uploading).toBe(true));
};

test("the documents step shows its loading state while a document uploads, and ends it with the upload", async () => {
  const { getFlow, endUpload } = renderReport();
  await walkToDocuments(getFlow);

  const reviewReport = screen.getByRole("button", { name: "Review report" });
  expect(reviewReport.getAttribute("aria-busy")).toBe("false");

  await uploadPoliceReport(getFlow);
  expect(screen.getByRole("button", { name: "Review report" }).getAttribute("aria-busy")).toBe(
    "true",
  );
  expect(screen.getByRole("button", { name: "Previous" }).hasAttribute("disabled")).toBe(true);

  endUpload();

  await waitFor(() => expect(getFlow().uploading).toBe(false));
  expect(screen.getByRole("button", { name: "Review report" }).getAttribute("aria-busy")).toBe(
    "false",
  );
  expect(screen.getByText("report.pdf")).toBeTruthy();
});

test("the flow forgets the uploads of a documents step that unmounts", async () => {
  const { getFlow, hideReport } = renderReport();
  await walkToDocuments(getFlow);
  await uploadPoliceReport(getFlow);

  hideReport();

  expect(getFlow().uploading).toBe(false);
});

describe("step URL", () => {
  const BASE = "/fraud-report";
  const LEFT = "/transactions";
  // `/fraud-report/<case ID>/<step>`, without the case ID before the first save
  const getStepUrl = (urlStep: string | undefined, disputeCaseId?: string) =>
    [BASE, disputeCaseId, urlStep].filter(segment => segment != null).join("/");

  const readUrl = (path: readonly string[]) => parseFraudReportUrlPath(path.slice(1));

  const incidentValues = {
    reportedReason: "Unauthorized",
    reportedTypology: "Other",
    description: "Payments I didn't make",
  } as const;

  // The transactions and review steps' lists watch their end, which jsdom doesn't provide
  class NoIntersectionObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  }

  beforeEach(() => {
    // LakeSelect, on the earlier steps, reads the CSS Highlight API
    vi.stubGlobal("CSS", {});
    vi.stubGlobal("IntersectionObserver", NoIntersectionObserver);
    replaceUnsafe(BASE);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  const createFake = ({
    alreadyReported = [],
    cases = [],
  }: {
    alreadyReported?: { transactionId: string; disputeCaseId: null }[];
    cases?: FraudReportCase[];
  } = {}) =>
    createFakeFraudReportApi({
      transactions: [
        { id: "transfer-1", accountId: "account-1", type: "SepaCreditTransferOut" },
        { id: "transfer-2", accountId: "account-1", type: "SepaCreditTransferOut" },
      ],
      accountMemberships: [{ id: "member-1", accountId: "account-1" }],
      alreadyReported,
      cases,
    });

  const renderRoutedReport = ({
    routed = true,
    alreadyReported = [],
    fake = createFake({ alreadyReported }),
    ready = true,
  }: {
    routed?: boolean;
    alreadyReported?: { transactionId: string; disputeCaseId: null }[];
    // Shared with an earlier render, to reopen the case it saved
    fake?: ReturnType<typeof createFake>;
    // False while the app loads the members: the flow runs, FraudReport isn't mounted yet
    ready?: boolean;
  } = {}) => {
    const onExit = vi.fn(() => pushUnsafe(LEFT));
    const flowRef: { current: FraudReportFlow | null } = { current: null };

    // Stands for the app's page: its route reads the case ID and the step segment, and the
    // URL it loads on opens the case
    const Page = ({ ready }: { ready: boolean }) => {
      const location = useLocation();
      const [openCase] = useState(() => {
        const { disputeCaseId, urlStep } = readUrl(location.path);
        return disputeCaseId == null
          ? undefined
          : { accountId: "account-1", disputeCaseId, urlStep };
      });
      const flow = useFraudReportFlow({ api: fake, onExit, openCase, canReportForOthers: true });
      flowRef.current = flow;

      return !ready || location.path[0] !== "fraud-report" ? null : (
        <FraudReport
          flow={flow}
          api={fake}
          accountMemberships={[]}
          currentAccountMembership={Option.None()}
          renderPicker={() => null}
          stepUrl={routed ? { ...readUrl(location.path), getStepUrl } : undefined}
        />
      );
    };

    const push = vi.spyOn(window.history, "pushState");
    const replace = vi.spyOn(window.history, "replaceState");
    const { rerender } = render(<Page ready={ready} />);

    const getFlow = () => {
      if (flowRef.current == null) {
        throw new Error("The flow isn't rendered");
      }
      return flowRef.current;
    };

    return {
      fake,
      getFlow,
      onExit,
      mountReport: () => rerender(<Page ready={true} />),
      next: (values = {}) => act(() => getFlow().next(values)),
      previous: () => act(() => getFlow().previous()),
      visit: (url: string) => act(() => pushUnsafe(url)),
      pushed: () => push.mock.calls.map(([, , url]) => url),
      // A call without a URL only marks the entry's position in the report
      replaced: () => replace.mock.calls.flatMap(([, , url]) => (url == null ? [] : [url])),
      clearCalls: () => {
        push.mockClear();
        replace.mockClear();
      },
    };
  };

  type Report = ReturnType<typeof renderRoutedReport>;

  const transfer = (id: string) => createFakeTransaction(id, "SepaCreditTransferOut");

  const walkToIncident = (report: Report, transactions = [transfer("transfer-1")]) => {
    report.next();
    report.next({ victimAccountMembershipId: "member-1" });
    report.next({ transactions });
    expect(report.getFlow().step).toBe("Incident");
  };

  const walkToReview = (report: Report, transactions?: ReturnType<typeof transfer>[]) => {
    walkToIncident(report, transactions);
    report.next(incidentValues);
    report.next();
    report.next();
    expect(report.getFlow().step).toBe("Review");
  };

  const path = () => window.location.pathname;

  // The report's URL for a step, with the case ID once the draft exists
  const at = (report: Report, urlStep?: string) =>
    getStepUrl(urlStep, report.getFlow().disputeCaseId.toUndefined());

  test("without a step URL, writes nothing in the URL", () => {
    const report = renderRoutedReport({ routed: false });

    walkToIncident(report);
    report.previous();
    report.visit(`${BASE}/victim`);

    expect(report.getFlow().step).toBe("Transactions");
    expect(report.pushed()).toEqual([`${BASE}/victim`]);
    expect(report.replaced()).toEqual([]);
  });

  test("replaces the intro's URL with the first step's, then adds an entry for Continue and Previous", () => {
    const report = renderRoutedReport();

    report.next();
    expect(report.replaced()).toEqual([`${BASE}/victim`]);
    expect(report.pushed()).toEqual([]);

    report.next({ victimAccountMembershipId: "member-1" });
    report.next({ transactions: [transfer("transfer-1")] });
    report.previous();

    expect(report.pushed()).toEqual([
      `${BASE}/transactions`,
      at(report, "incident"),
      at(report, "transactions"),
    ]);
    expect(report.replaced()).toEqual([`${BASE}/victim`]);
    expect(path()).toBe(at(report, "transactions"));
  });

  test("replaces the entry when a rejection sends the user back", () => {
    const report = renderRoutedReport({
      alreadyReported: [{ transactionId: "transfer-1", disputeCaseId: null }],
    });
    walkToReview(report, [transfer("transfer-1"), transfer("transfer-2")]);
    report.clearCalls();

    report.next();

    expect(report.getFlow().step).toBe("Transactions");
    expect(report.pushed()).toEqual([]);
    expect(report.replaced()).toEqual([at(report, "transactions")]);
  });

  test("moves the flow to an earlier step opened from the URL, without writing it again", () => {
    const report = renderRoutedReport();
    walkToIncident(report);
    report.clearCalls();

    report.visit(at(report, "victim"));

    expect(report.getFlow().step).toBe("Victim");
    expect(report.pushed()).toEqual([at(report, "victim")]);
    expect(report.replaced()).toEqual([]);
  });

  test("follows the browser's Back to the previous step, giving its entry the case ID", async () => {
    const report = renderRoutedReport();
    walkToIncident(report);
    report.clearCalls();

    // The transactions step's entry is from before the first save, without the case ID
    act(() => window.history.back());

    await waitFor(() => expect(report.getFlow().step).toBe("Transactions"));
    expect(report.pushed()).toEqual([]);
    expect(report.replaced()).toEqual([at(report, "transactions")]);
    expect(path()).toMatch(/^\/fraud-report\/[\w-]+\/transactions$/);
  });

  test("moves with every Back and Forward after Previous", async () => {
    const report = renderRoutedReport();
    walkToIncident(report);
    act(() => report.getFlow().previous());
    expect(path()).toBe(at(report, "transactions"));

    act(() => window.history.back());
    await waitFor(() => expect(report.getFlow().step).toBe("Incident"));

    act(() => window.history.back());
    await waitFor(() => expect(report.getFlow().step).toBe("Transactions"));

    act(() => window.history.back());
    await waitFor(() => expect(report.getFlow().step).toBe("Victim"));

    act(() => window.history.forward());
    await waitFor(() => expect(report.getFlow().step).toBe("Transactions"));
    expect(path()).toBe(at(report, "transactions"));
  });

  test("moves with every Back and Forward after Previous then an unchanged Continue", async () => {
    const report = renderRoutedReport();
    walkToReview(report);
    report.previous();
    report.previous();
    report.previous();
    expect(report.getFlow().step).toBe("Incident");
    report.next(incidentValues);
    expect(report.getFlow().step).toBe("Transfer");

    act(() => window.history.back());
    await waitFor(() => expect(report.getFlow().step).toBe("Incident"));
    act(() => window.history.back());
    await waitFor(() => expect(report.getFlow().step).toBe("Transfer"));
    // Past the current step: only reachable because the unchanged Continue kept Review reached
    act(() => window.history.back());
    await waitFor(() => expect(report.getFlow().step).toBe("Documents"));

    act(() => window.history.forward());
    await waitFor(() => expect(report.getFlow().step).toBe("Transfer"));
    expect(path()).toBe(at(report, "transfer"));
  });

  test.each([
    { name: "a step not reached yet", urlStep: "documents" },
    { name: "a step the report doesn't have", urlStep: "card" },
    { name: "an unknown step", urlStep: "unknown" },
    { name: "the intro", urlStep: undefined },
  ])("puts the current step back in the URL for $name", ({ urlStep }) => {
    const report = renderRoutedReport();
    walkToIncident(report);
    report.clearCalls();

    report.visit(at(report, urlStep));

    expect(report.getFlow().step).toBe("Incident");
    expect(report.replaced()).toEqual([at(report, "incident")]);
    expect(path()).toBe(at(report, "incident"));
  });

  test("opens the intro when the page loads on a step's URL", () => {
    replaceUnsafe(`${BASE}/incident`);

    const report = renderRoutedReport();

    expect(report.getFlow().step).toBe("Intro");
    expect(path()).toBe(BASE);
  });

  test("leaves the report when the URL changes on the submitted step", async () => {
    const report = renderRoutedReport();
    walkToReview(report);
    report.next();
    expect(report.getFlow().step).toBe("Submitted");
    expect(path()).toBe(at(report, "submitted"));

    report.visit(`${BASE}/review`);

    await waitFor(() => expect(report.onExit).toHaveBeenCalledTimes(1));
    expect(path()).toBe(LEFT);
  });

  // The case was deleted elsewhere: the submit is rejected and the report ends on Rejected
  const walkToRejected = (report: Report) => {
    walkToReview(report);
    vi.spyOn(report.fake, "submit").mockReturnValueOnce(
      Future.value(
        Result.Error({
          kind: "rejection" as const,
          rejection: {
            __typename: "DisputeCaseNotFoundRejection" as const,
            disputeCaseId: "case-1",
            message: "",
          },
        }),
      ),
    );
    report.next();
    expect(report.getFlow().step).toBe("Rejected");
    expect(path()).toBe(at(report, "rejected"));
  };

  test("leaves the report when the URL changes on the rejected step", async () => {
    const report = renderRoutedReport();
    walkToRejected(report);

    report.visit(`${BASE}/review`);

    await waitFor(() => expect(report.onExit).toHaveBeenCalledTimes(1));
    expect(path()).toBe(LEFT);
  });

  test("replaces the rejected step's entry when Try again moves on", () => {
    const report = renderRoutedReport();
    walkToRejected(report);
    report.clearCalls();

    act(() => report.getFlow().retry());

    expect(report.getFlow().step).toBe("Submitted");
    expect(report.pushed()).toEqual([]);
    expect(report.replaced()).toEqual([at(report, "submitted")]);
  });

  test("puts the rejected step back in the URL while Try again runs", () => {
    const report = renderRoutedReport();
    walkToRejected(report);
    vi.spyOn(report.fake, "submit").mockReturnValueOnce(Future.make(() => {}));
    act(() => report.getFlow().retry());
    expect(report.getFlow().saving).toBe(true);

    report.visit(`${BASE}/review`);

    expect(report.onExit).not.toHaveBeenCalled();
    expect(report.getFlow().step).toBe("Rejected");
    expect(path()).toBe(at(report, "rejected"));
  });

  test("stays where the app's onExit went after a cancel", async () => {
    const report = renderRoutedReport();
    walkToIncident(report);

    act(() => report.getFlow().cancel());

    await waitFor(() => expect(report.onExit).toHaveBeenCalledTimes(1));
    expect(path()).toBe(LEFT);
  });

  test("leaves the URL to the app's onExit after a cancel, even when it navigates later", async () => {
    const report = renderRoutedReport();
    walkToIncident(report);
    report.onExit.mockImplementation(() => {});
    report.clearCalls();

    act(() => report.getFlow().cancel());

    await waitFor(() => expect(report.onExit).toHaveBeenCalledTimes(1));
    expect(report.getFlow().step).toBe("Intro");
    expect(report.pushed()).toEqual([]);
    expect(report.replaced()).toEqual([]);
    // Back on the report's first entry, which the app's onExit replaces
    expect(path()).toBe(`${BASE}/victim`);
  });

  describe("leaving", () => {
    const BEFORE = "/account";

    // The app's page opens the report with a new entry, and its onExit replaces the current one
    const openFromAccount = () => {
      replaceUnsafe(BEFORE);
      pushUnsafe(BASE);
      const report = renderRoutedReport();
      report.onExit.mockImplementation(() => replaceUnsafe(LEFT));
      return report;
    };

    const goBack = async (expected: string) => {
      act(() => window.history.back());
      await waitFor(() => expect(path()).toBe(expected));
    };

    test.each([
      { step: "Incident", walk: walkToIncident },
      { step: "Review", walk: (report: Report) => walkToReview(report) },
    ])("leaves no step entry behind after a cancel on $step", async ({ step, walk }) => {
      const report = openFromAccount();
      walk(report);

      act(() => report.getFlow().cancel());

      // Keeps its screen until the history is back on the report's first entry
      expect(report.getFlow().step).toBe(step);
      expect(report.getFlow().saving).toBe(true);
      expect(report.onExit).not.toHaveBeenCalled();
      await waitFor(() => expect(report.onExit).toHaveBeenCalledTimes(1));
      expect(path()).toBe(LEFT);
      await goBack(BEFORE);
    });

    test("leaves no step entry behind from a report started again on the same mount", async () => {
      const report = openFromAccount();
      // The app keeps the report mounted: its onExit goes back to the intro's URL
      report.onExit.mockImplementation(() => replaceUnsafe(BASE));
      walkToIncident(report);
      act(() => report.getFlow().cancel());
      await waitFor(() => expect(report.onExit).toHaveBeenCalledTimes(1));
      expect(path()).toBe(BASE);

      walkToIncident(report);
      act(() => report.getFlow().cancel());

      await waitFor(() => expect(report.onExit).toHaveBeenCalledTimes(2));
      expect(path()).toBe(BASE);
      await goBack(BEFORE);
    });

    test("leaves no step entry behind after Back on the submitted step", async () => {
      const report = openFromAccount();
      walkToReview(report);
      report.next();
      expect(report.getFlow().step).toBe("Submitted");

      act(() => window.history.back());

      await waitFor(() => expect(report.onExit).toHaveBeenCalledTimes(1));
      expect(path()).toBe(LEFT);
      await goBack(BEFORE);
      expect(report.onExit).toHaveBeenCalledTimes(1);
    });

    test("leaves no step entry behind after Back on the rejected step", async () => {
      const report = openFromAccount();
      walkToRejected(report);

      act(() => window.history.back());

      await waitFor(() => expect(report.onExit).toHaveBeenCalledTimes(1));
      expect(path()).toBe(LEFT);
      await goBack(BEFORE);
    });

    test("leaves no entry behind for a step opened from the stepper's link", async () => {
      const report = openFromAccount();
      walkToIncident(report);
      report.visit(at(report, "victim"));
      expect(report.getFlow().step).toBe("Victim");

      act(() => report.getFlow().cancel());

      await waitFor(() => expect(report.onExit).toHaveBeenCalledTimes(1));
      await goBack(BEFORE);
    });

    test("leaves no step entry behind after Back and Forward between steps", async () => {
      const report = openFromAccount();
      walkToIncident(report);
      act(() => window.history.back());
      await waitFor(() => expect(report.getFlow().step).toBe("Transactions"));
      act(() => window.history.forward());
      await waitFor(() => expect(report.getFlow().step).toBe("Incident"));

      act(() => report.getFlow().cancel());

      await waitFor(() => expect(report.onExit).toHaveBeenCalledTimes(1));
      await goBack(BEFORE);
    });

    test("goes back only to the reloaded entry from a report reopened by a reload", async () => {
      const earlier = openFromAccount();
      walkToIncident(earlier);
      earlier.next(incidentValues);
      cleanup();
      // A reload keeps the entries' state, but going back to an entry from before it would load
      // that page again: positions written by another document don't count
      window.history.replaceState(
        { ...window.history.state, fraudReportDocument: "before-reload" },
        "",
      );
      const report = renderRoutedReport({ fake: earlier.fake });
      report.onExit.mockImplementation(() => replaceUnsafe(LEFT));
      expect(report.getFlow().step).toBe("Transfer");
      report.next();
      expect(report.getFlow().step).toBe("Documents");
      const go = vi.spyOn(window.history, "go");

      act(() => report.getFlow().cancel());

      await waitFor(() => expect(report.onExit).toHaveBeenCalledTimes(1));
      expect(go).toHaveBeenCalledWith(-1);
      expect(path()).toBe(LEFT);
      // The reloaded entry is now the app's page: the step entries from before the reload stay,
      // and Back opens the intro on one of them
      await goBack(BASE);
    });

    test("goes back once when the report is closed twice", async () => {
      const report = openFromAccount();
      walkToReview(report);
      report.next();
      expect(report.getFlow().step).toBe("Submitted");
      const go = window.history.go.bind(window.history);
      // A second Close before the first one renders
      const spy = vi.spyOn(window.history, "go").mockImplementationOnce(delta => {
        report.getFlow().cancel();
        go(delta);
      });

      act(() => report.getFlow().cancel());

      await waitFor(() => expect(report.onExit).toHaveBeenCalledTimes(1));
      expect(spy).toHaveBeenCalledTimes(1);
      await goBack(BEFORE);
      expect(report.onExit).toHaveBeenCalledTimes(1);
    });

    test("ignores moves while it goes back", async () => {
      const report = openFromAccount();
      report.next();
      report.next({ victimAccountMembershipId: "member-1" });
      expect(report.getFlow().step).toBe("Transactions");

      // No draft yet: nothing to cancel through the API
      act(() => report.getFlow().cancel());
      report.previous();

      expect(report.getFlow().step).toBe("Transactions");
      await waitFor(() => expect(report.onExit).toHaveBeenCalledTimes(1));
      await goBack(BEFORE);
    });

    test("doesn't count a step entry an app's blocker refused", () => {
      const report = openFromAccount();
      report.next();
      const Blocker = () => {
        useBlocker(true, "Leave?");
        return null;
      };
      const blocker = render(<Blocker />);
      vi.spyOn(window, "confirm").mockReturnValue(false);
      report.next({ victimAccountMembershipId: "member-1" });
      expect(report.getFlow().step).toBe("Transactions");
      blocker.unmount();
      const go = vi.spyOn(window.history, "go");

      act(() => report.getFlow().cancel());

      expect(go).not.toHaveBeenCalled();
      expect(report.onExit).toHaveBeenCalledTimes(1);
      expect(path()).toBe(LEFT);
    });

    test("leaves at once from the first step, without moving in the history", () => {
      const report = openFromAccount();
      report.next();
      const go = vi.spyOn(window.history, "go");

      act(() => report.getFlow().cancel());

      expect(report.onExit).toHaveBeenCalledTimes(1);
      expect(go).not.toHaveBeenCalled();
      expect(path()).toBe(LEFT);
    });

    test("stays on the step without moving in the history when the cancel fails", () => {
      const report = openFromAccount();
      walkToIncident(report);
      vi.spyOn(report.fake, "cancel").mockReturnValueOnce(
        Future.value(Result.Error({ kind: "error" as const, error: new Error("Network") })),
      );
      const go = vi.spyOn(window.history, "go");

      act(() => report.getFlow().cancel());

      expect(report.getFlow().step).toBe("Incident");
      expect(report.onExit).not.toHaveBeenCalled();
      expect(go).not.toHaveBeenCalled();
      expect(path()).toBe(at(report, "incident"));
    });
  });

  describe("saved link", () => {
    const closedCase = (statusInfo: FraudReportCase["statusInfo"]): FraudReportCase => ({
      id: "case-closed",
      accountId: "account-1",
      statusInfo,
      transactions: [transfer("transfer-1")],
      fraudDetails: null,
      fraudCardDetails: null,
      fraudTransferDetails: null,
      victimAccountMembershipId: null,
      hasVictim: false,
      externalReference: null,
      supportingDocumentCollection: { id: "collection-closed", status: "Canceled" },
      createdAt: "2026-11-24T10:00:00.000Z",
      updatedAt: "2026-11-24T10:00:00.000Z",
    });

    // A report saved up to the incident (or only its transactions), left, then opened again from
    // `urlStep`'s link
    const reopen = (urlStep: string, { incident = true } = {}) => {
      const earlier = renderRoutedReport();
      walkToIncident(earlier);
      if (incident) {
        earlier.next(incidentValues);
      }
      const url = at(earlier, urlStep);
      cleanup();
      replaceUnsafe(url);
      // The history spies stay across renders: the reopened report's writes start from none
      earlier.clearCalls();
      return { fake: earlier.fake, url };
    };

    test("opens the link's step with the saved answers once the case is read", () => {
      const { fake, url } = reopen("incident");
      let answer = () => {};
      const getCase = fake.getCase;
      vi.spyOn(fake, "getCase").mockImplementationOnce(input =>
        Future.make(resolve => {
          answer = () => getCase(input).onResolve(resolve);
        }),
      );

      const report = renderRoutedReport({ fake });

      expect(report.getFlow().isOpening).toBe(true);
      expect(screen.getByRole("progressbar", { name: "Opening your report" })).toBeTruthy();
      expect(screen.queryByRole("heading")).toBeNull();

      act(() => answer());

      expect(screen.getByRole("heading", { name: "Describe what happened" })).toBeTruthy();
      expect(screen.getByDisplayValue("Payments I didn't make")).toBeTruthy();
      expect(report.getFlow().values.transactions).toEqual([transfer("transfer-1")]);
      expect(report.pushed()).toEqual([]);
      expect(report.replaced()).toEqual([]);
      expect(path()).toBe(url);
    });

    test("opens the first step left to answer when the link's step is further", () => {
      const { fake } = reopen("documents", { incident: false });

      const report = renderRoutedReport({ fake });

      expect(report.getFlow().step).toBe("Incident");
      expect(report.replaced()).toEqual([at(report, "incident")]);
      expect(path()).toBe(at(report, "incident"));
    });

    test("opens the review step once every answer is in", () => {
      const { fake, url } = reopen("review");

      const report = renderRoutedReport({ fake });

      expect(screen.getByRole("heading", { name: "Check your report" })).toBeTruthy();
      expect(report.replaced()).toEqual([]);
      expect(path()).toBe(url);
    });

    test("opens the step Back went to while the case was read", async () => {
      const { fake, url } = reopen("incident");
      const cardUrl = url.replace(/incident$/, "card");
      pushUnsafe(cardUrl);
      let answer = () => {};
      const getCase = fake.getCase;
      vi.spyOn(fake, "getCase").mockImplementationOnce(input =>
        Future.make(resolve => {
          answer = () => getCase(input).onResolve(resolve);
        }),
      );
      const report = renderRoutedReport({ fake });
      report.clearCalls();

      act(() => window.history.back());
      await waitFor(() => expect(path()).toBe(url));
      act(() => answer());

      expect(report.getFlow().step).toBe("Incident");
      expect(screen.getByRole("heading", { name: "Describe what happened" })).toBeTruthy();
      expect(path()).toBe(url);
      expect(report.pushed()).toEqual([]);
      expect(report.replaced()).toEqual([]);
    });

    test.each([
      {
        statusInfo: { status: "Expired", expiredAt: "2026-12-01T10:00:00.000Z" },
        title: "This report has expired",
        description: "Reports are saved for 30 days after your last change. Start a new report.",
        startNew: true,
      },
      {
        statusInfo: { status: "Canceled", canceledAt: "2026-12-01T10:00:00.000Z" },
        title: "This report was canceled",
        description: "Start a new report.",
        startNew: true,
      },
      {
        statusInfo: { status: "Submitted", submittedAt: "2026-12-01T10:00:00.000Z" },
        title: "This report has already been submitted",
        description: "If you have more information, contact your banking service provider.",
        startNew: false,
      },
    ] as const)(
      "shows its page for a case that is $statusInfo.status",
      ({ statusInfo, title, description, startNew }) => {
        replaceUnsafe(`${BASE}/case-closed/incident`);

        renderRoutedReport({ fake: createFake({ cases: [closedCase(statusInfo)] }) });

        const heading = screen.getByRole("heading", { name: title });
        expect(document.activeElement).toBe(heading);
        expect(screen.getByText(description)).toBeTruthy();
        expect(screen.queryAllByRole("button", { name: "Start a new report" })).toHaveLength(
          startNew ? 1 : 0,
        );
        expect(path()).toBe(`${BASE}/case-closed/incident`);
      },
    );

    test("leaves with Back on a closed case's page", async () => {
      replaceUnsafe(`${BASE}/case-closed/review`);
      pushUnsafe(`${BASE}/case-closed/submitted`);
      const report = renderRoutedReport({
        fake: createFake({
          cases: [closedCase({ status: "Submitted", submittedAt: "2026-12-01T10:00:00.000Z" })],
        }),
      });
      expect(
        screen.getByRole("heading", { name: "This report has already been submitted" }),
      ).toBeTruthy();

      act(() => window.history.back());

      await waitFor(() => expect(report.onExit).toHaveBeenCalledTimes(1));
      expect(path()).toBe(LEFT);
    });

    test("doesn't go back past an entry Back reached without its position in the report", async () => {
      replaceUnsafe("/account");
      pushUnsafe(`${BASE}/case-closed/review`);
      pushUnsafe(`${BASE}/case-closed/submitted`);
      const report = renderRoutedReport({
        fake: createFake({
          cases: [closedCase({ status: "Submitted", submittedAt: "2026-12-01T10:00:00.000Z" })],
        }),
      });
      report.onExit.mockImplementation(() => replaceUnsafe(LEFT));

      act(() => window.history.back());

      await waitFor(() => expect(report.onExit).toHaveBeenCalledTimes(1));
      expect(path()).toBe(LEFT);
      act(() => window.history.back());
      await waitFor(() => expect(path()).toBe("/account"));
    });

    test("shows the not-found page for a case it can't read", () => {
      replaceUnsafe(`${BASE}/case-unknown/incident`);

      renderRoutedReport();

      expect(screen.getByRole("heading", { name: "We can't find this report" })).toBeTruthy();
      expect(
        screen.getByText("Check the link, or contact your banking service provider."),
      ).toBeTruthy();
      expect(screen.queryByRole("button")).toBeNull();
    });

    test("shows the not-found page when FraudReport mounts after the case is read", async () => {
      replaceUnsafe(`${BASE}/case-unknown/incident`);
      const report = renderRoutedReport({ ready: false });
      expect(report.getFlow().openingFailure).toBe("NotFound");

      report.mountReport();

      expect(screen.getByRole("heading", { name: "We can't find this report" })).toBeTruthy();
      expect(report.onExit).not.toHaveBeenCalled();

      report.visit(`${BASE}/case-unknown/transactions`);

      await waitFor(() => expect(report.onExit).toHaveBeenCalledTimes(1));
    });

    test("starts a new report on the intro's URL from an expired case's page", () => {
      replaceUnsafe(`${BASE}/case-closed/incident`);
      const report = renderRoutedReport({
        fake: createFake({
          cases: [closedCase({ status: "Expired", expiredAt: "2026-12-01T10:00:00.000Z" })],
        }),
      });

      fireEvent.click(screen.getByRole("button", { name: "Start a new report" }));

      expect(document.activeElement).toBe(screen.getByRole("heading", { name: "Report fraud" }));
      expect(report.getFlow().step).toBe("Intro");
      expect(path()).toBe(BASE);

      report.next();

      expect(path()).toBe(`${BASE}/victim`);
    });

    test("reads the case again with Try again after a load error", () => {
      const { fake, url } = reopen("incident");
      let answer = () => {};
      const getCase = fake.getCase;
      vi.spyOn(fake, "getCase")
        .mockReturnValueOnce(
          Future.value(Result.Error({ kind: "error" as const, error: new Error("Network") })),
        )
        .mockImplementationOnce(input =>
          Future.make(resolve => {
            answer = () => getCase(input).onResolve(resolve);
          }),
        );

      const report = renderRoutedReport({ fake });

      const alert = screen.getByRole("alert");
      expect(alert.textContent).toContain("An error occurred");
      expect(document.activeElement).toBe(alert);
      expect(report.getFlow().step).toBe("Intro");
      expect(path()).toBe(url);

      fireEvent.click(screen.getByRole("button", { name: "Try again" }));

      expect(document.activeElement).toBe(
        screen.getByRole("progressbar", { name: "Opening your report" }),
      );

      act(() => answer());

      expect(document.activeElement).toBe(
        screen.getByRole("heading", { name: "Describe what happened" }),
      );
      expect(fake.getCase).toHaveBeenCalledTimes(2);
    });

    test("starts on the intro without reading a case when the URL has no case ID", () => {
      const fake = createFake();
      const getCase = vi.spyOn(fake, "getCase");

      renderRoutedReport({ fake });

      expect(screen.getByRole("heading", { name: "Report fraud" })).toBeTruthy();
      expect(getCase).not.toHaveBeenCalled();
    });

    test("puts its case back when the URL carries another case's ID", () => {
      const report = renderRoutedReport();
      walkToIncident(report);
      report.clearCalls();

      report.visit(`${BASE}/case-other/incident`);

      expect(report.getFlow().step).toBe("Incident");
      expect(report.replaced()).toEqual([at(report, "incident")]);
      expect(path()).toBe(at(report, "incident"));
    });
  });
});
