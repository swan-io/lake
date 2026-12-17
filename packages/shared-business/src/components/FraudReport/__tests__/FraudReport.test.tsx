import { Future, Option, Result } from "@bloodyowl/boxed";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { pushUnsafe, replaceUnsafe, useLocation } from "@zoontek/chicane";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { useFraudReportFlow } from "../../../hooks/useFraudReportFlow";
import type { FraudReportApi } from "../../../utils/fraudReport/api";
import {
  createFakeFraudReportApi,
  createFakeTransaction,
} from "../../../utils/fraudReport/fakeApi";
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
  const getStepUrl = (urlStep: string | undefined) =>
    urlStep == null ? BASE : `${BASE}/${urlStep}`;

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

  const renderRoutedReport = ({
    routed = true,
    alreadyReported = [],
  }: {
    routed?: boolean;
    alreadyReported?: { transactionId: string; disputeCaseId: null }[];
  } = {}) => {
    const fake = createFakeFraudReportApi({
      transactions: [
        { id: "transfer-1", accountId: "account-1", type: "SepaCreditTransferOut" },
        { id: "transfer-2", accountId: "account-1", type: "SepaCreditTransferOut" },
      ],
      accountMemberships: [{ id: "member-1", accountId: "account-1" }],
      alreadyReported,
    });
    const onExit = vi.fn(() => pushUnsafe(LEFT));
    const flowRef: { current: FraudReportFlow | null } = { current: null };

    // Stands for the app's page: its route reads the step segment
    const Page = () => {
      const location = useLocation();
      const flow = useFraudReportFlow({ api: fake, onExit, canReportForOthers: true });
      flowRef.current = flow;

      return location.path[0] !== "fraud-report" ? null : (
        <FraudReport
          flow={flow}
          api={fake}
          accountMemberships={[]}
          currentAccountMembership={Option.None()}
          renderPicker={() => null}
          stepUrl={routed ? { urlStep: location.path[1], getStepUrl } : undefined}
        />
      );
    };

    const push = vi.spyOn(window.history, "pushState");
    const replace = vi.spyOn(window.history, "replaceState");
    render(<Page />);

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
      next: (values = {}) => act(() => getFlow().next(values)),
      previous: () => act(() => getFlow().previous()),
      visit: (url: string) => act(() => pushUnsafe(url)),
      pushed: () => push.mock.calls.map(([, , url]) => url),
      replaced: () => replace.mock.calls.map(([, , url]) => url),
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
      `${BASE}/incident`,
      `${BASE}/transactions`,
    ]);
    expect(report.replaced()).toEqual([`${BASE}/victim`]);
    expect(path()).toBe(`${BASE}/transactions`);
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
    expect(report.replaced()).toEqual([`${BASE}/transactions`]);
  });

  test("moves the flow to an earlier step opened from the URL, without writing it again", () => {
    const report = renderRoutedReport();
    walkToIncident(report);
    report.clearCalls();

    report.visit(`${BASE}/victim`);

    expect(report.getFlow().step).toBe("Victim");
    expect(report.pushed()).toEqual([`${BASE}/victim`]);
    expect(report.replaced()).toEqual([]);
  });

  test("follows the browser's Back to the previous step", async () => {
    const report = renderRoutedReport();
    walkToIncident(report);

    act(() => window.history.back());

    await waitFor(() => expect(report.getFlow().step).toBe("Transactions"));
    expect(path()).toBe(`${BASE}/transactions`);
  });

  test("moves with every Back and Forward after Previous", async () => {
    const report = renderRoutedReport();
    walkToIncident(report);
    act(() => report.getFlow().previous());
    expect(path()).toBe(`${BASE}/transactions`);

    act(() => window.history.back());
    await waitFor(() => expect(report.getFlow().step).toBe("Incident"));

    act(() => window.history.back());
    await waitFor(() => expect(report.getFlow().step).toBe("Transactions"));

    act(() => window.history.back());
    await waitFor(() => expect(report.getFlow().step).toBe("Victim"));

    act(() => window.history.forward());
    await waitFor(() => expect(report.getFlow().step).toBe("Transactions"));
    expect(path()).toBe(`${BASE}/transactions`);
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
    expect(path()).toBe(`${BASE}/transfer`);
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

    report.visit(getStepUrl(urlStep));

    expect(report.getFlow().step).toBe("Incident");
    expect(report.replaced()).toEqual([`${BASE}/incident`]);
    expect(path()).toBe(`${BASE}/incident`);
  });

  test("opens the intro when the page loads on a step's URL", () => {
    replaceUnsafe(`${BASE}/incident`);

    const report = renderRoutedReport();

    expect(report.getFlow().step).toBe("Intro");
    expect(path()).toBe(BASE);
  });

  test("leaves the report when the URL changes on the submitted step", () => {
    const report = renderRoutedReport();
    walkToReview(report);
    report.next();
    expect(report.getFlow().step).toBe("Submitted");
    expect(path()).toBe(`${BASE}/submitted`);

    report.visit(`${BASE}/review`);

    expect(report.onExit).toHaveBeenCalledTimes(1);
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
    expect(path()).toBe(`${BASE}/rejected`);
  };

  test("leaves the report when the URL changes on the rejected step", () => {
    const report = renderRoutedReport();
    walkToRejected(report);

    report.visit(`${BASE}/review`);

    expect(report.onExit).toHaveBeenCalledTimes(1);
    expect(path()).toBe(LEFT);
  });

  test("replaces the rejected step's entry when Try again moves on", () => {
    const report = renderRoutedReport();
    walkToRejected(report);
    report.clearCalls();

    act(() => report.getFlow().retry());

    expect(report.getFlow().step).toBe("Submitted");
    expect(report.pushed()).toEqual([]);
    expect(report.replaced()).toEqual([`${BASE}/submitted`]);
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
    expect(path()).toBe(`${BASE}/rejected`);
  });

  test("stays where the app's onExit went after a cancel", () => {
    const report = renderRoutedReport();
    walkToIncident(report);

    act(() => report.getFlow().cancel());

    expect(report.onExit).toHaveBeenCalledTimes(1);
    expect(path()).toBe(LEFT);
  });

  test("leaves the URL to the app's onExit after a cancel, even when it navigates later", () => {
    const report = renderRoutedReport();
    walkToIncident(report);
    report.onExit.mockImplementation(() => {});
    report.clearCalls();

    act(() => report.getFlow().cancel());

    expect(report.onExit).toHaveBeenCalledTimes(1);
    expect(report.getFlow().step).toBe("Intro");
    expect(report.pushed()).toEqual([]);
    expect(report.replaced()).toEqual([]);
    expect(path()).toBe(`${BASE}/incident`);
  });
});
