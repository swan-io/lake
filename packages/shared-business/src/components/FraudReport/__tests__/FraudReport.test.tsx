import { Future, Option, Result } from "@bloodyowl/boxed";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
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
