import { Future, Result } from "@bloodyowl/boxed";
import { NetworkError, Response } from "@bloodyowl/request";
import { Meta, StoryObj } from "@storybook/react";
import { WithCurrentColor } from "@swan-io/lake/src/components/WithCurrentColor";
import { noop } from "@swan-io/lake/src/utils/function";
import { ComponentProps } from "react";
import { StyleSheet } from "react-native";
import { expect, fn, mocked, userEvent, waitFor, within } from "storybook/test";
import { DocumentsStep } from "../src/components/FraudReport/DocumentsStep";
import { FraudReportLayout } from "../src/components/FraudReport/FraudReportLayout";
import {
  UploadOutput,
  uploadSupportingDocumentFile,
} from "../src/components/SupportingDocumentCollection";
import { UploadOutputWithId } from "../src/hooks/useFilesUploader";
import { FraudReportDocument } from "../src/utils/fraudReport/documents";
import { createFakeFraudReportApi } from "../src/utils/fraudReport/fakeApi";
import { StoryBlock, StoryPart } from "./_StoriesComponents";

export default {
  title: "Fraud report/FraudReportDocumentsStep",
  component: DocumentsStep,
} as Meta<typeof DocumentsStep>;

const styles = StyleSheet.create({
  mobile: {
    maxWidth: 390,
  },
});

type Props = ComponentProps<typeof DocumentsStep>;

const COLLECTION_ID = "supporting-document-collection";

const documents: FraudReportDocument[] = [
  {
    purpose: "PoliceReport",
    file: { id: "police", name: "police_report.pdf", statusInfo: { status: "Uploaded" } },
  },
  {
    purpose: "FraudEvidence",
    file: { id: "screenshot", name: "screenshot.heic", statusInfo: { status: "Uploaded" } },
  },
  {
    purpose: "DisputeCorrespondence",
    file: { id: "email", name: "email_to_the_merchant.pdf", statusInfo: { status: "Uploaded" } },
  },
];

const api: Props["api"] = createFakeFraudReportApi({ transactions: [], accountMemberships: [] });

const Step = ({
  initialDocuments = [],
  loading,
  onNext = noop,
  onPrevious = noop,
  onDocumentsChange = noop,
  api: storyApi = api,
}: Partial<Props>) => (
  <FraudReportLayout activeStep="Documents" detailsSteps={["Card"]}>
    <DocumentsStep
      values={{}}
      supportingDocumentCollectionId={COLLECTION_ID}
      api={storyApi}
      initialDocuments={initialDocuments}
      loading={loading}
      onNext={onNext}
      onPrevious={onPrevious}
      onDocumentsChange={onDocumentsChange}
    />
  </FraudReportLayout>
);

export const States: StoryObj<typeof DocumentsStep> = {
  render: () => (
    <WithCurrentColor variant="live">
      <StoryBlock title="Documents step" description={["Police report and other documents"]}>
        <StoryPart title="No documents yet">
          <Step />
        </StoryPart>

        <StoryPart title="With documents">
          <Step initialDocuments={documents} />
        </StoryPart>

        <StoryPart title="Saving">
          <Step initialDocuments={documents} loading={true} />
        </StoryPart>

        <StoryPart title="No documents yet, mobile" style={styles.mobile}>
          <Step />
        </StoryPart>

        <StoryPart title="With documents, mobile" style={styles.mobile}>
          <Step initialDocuments={documents} />
        </StoryPart>
      </StoryBlock>
    </WithCurrentColor>
  ),
};

const render = (args: Props) => (
  <WithCurrentColor variant="live">
    <Step {...args} />
  </WithCurrentColor>
);

const createSpies = () => {
  const slowApi = createFakeFraudReportApi({
    transactions: [],
    accountMemberships: [],
    delay: 200,
  });
  const { uploadFile = uploadSupportingDocumentFile } = slowApi;

  return {
    generateUpload: fn(slowApi.generateUpload),
    uploadFile: fn(uploadFile),
    removeFile: fn(slowApi.removeFile),
  };
};

const networkError = <Value,>() => Future.value(Result.Error<Value, unknown>("network"));

const uploadError = () =>
  Future.value(
    Result.Error<Response<string>, NetworkError>(new NetworkError("https://example.org")),
  );

const uploadSpies = createSpies();

export const UploadDocuments: StoryObj<typeof DocumentsStep> = {
  args: { initialDocuments: [], onDocumentsChange: fn(), onNext: fn(), api: uploadSpies },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, canvas }) => {
    const user = userEvent.setup({ pointerEventsCheck: 0 });

    let startUpload = noop;
    mocked(uploadSpies.generateUpload).mockImplementationOnce(() =>
      Future.make<Result<UploadOutputWithId<UploadOutput>, unknown>>(resolve => {
        startUpload = () =>
          resolve(
            Result.Ok({ id: "police", upload: { url: "https://example.org/upload", fields: [] } }),
          );
      }),
    );

    await user.upload(
      canvas.getByLabelText(/Police report/),
      new File(["file"], "police_report.pdf", { type: "application/pdf" }),
    );
    const reviewReport = canvas.getByRole("button", { name: "Review report" });
    await waitFor(() => expect(reviewReport).toHaveAttribute("aria-busy", "true"));
    await expect(canvas.getByRole("button", { name: "Previous" })).toHaveAttribute(
      "aria-disabled",
      "true",
    );
    await user.click(reviewReport);
    await expect(args.onNext).not.toHaveBeenCalled();

    startUpload();
    await expect(await canvas.findByText("police_report.pdf")).toBeVisible();
    await waitFor(() => expect(reviewReport).toHaveAttribute("aria-busy", "false"));
    await expect(uploadSpies.uploadFile).toHaveBeenCalled();
    await expect(args.api.generateUpload).toHaveBeenCalledWith({
      supportingDocumentCollectionId: COLLECTION_ID,
      fileName: "police_report.pdf",
      purpose: "PoliceReport",
    });

    await user.upload(
      canvas.getByLabelText(/Other documents/),
      new File(["file"], "screenshot.png", { type: "image/png" }),
    );
    await expect(await canvas.findByText("screenshot.png")).toBeVisible();
    await expect(args.api.generateUpload).toHaveBeenCalledWith({
      supportingDocumentCollectionId: COLLECTION_ID,
      fileName: "screenshot.png",
      purpose: "FraudEvidence",
    });

    await waitFor(() =>
      expect(args.onDocumentsChange).toHaveBeenLastCalledWith([
        {
          purpose: "PoliceReport",
          file: expect.objectContaining({
            name: "police_report.pdf",
            statusInfo: { status: "Uploaded" },
          }),
        },
        {
          purpose: "FraudEvidence",
          file: expect.objectContaining({
            name: "screenshot.png",
            statusInfo: { status: "Uploaded" },
          }),
        },
      ]),
    );

    await expect(args.onDocumentsChange).toHaveBeenCalledTimes(2);

    const reportedStatuses = mocked(args.onDocumentsChange).mock.calls.flatMap(([documents]) =>
      documents.map(({ file }) => file.statusInfo.status),
    );
    await expect(reportedStatuses).not.toContain("Uploading");

    await user.click(reviewReport);
    await expect(args.onNext).toHaveBeenCalledWith({});
  },
};

export const RemoveADocument: StoryObj<typeof DocumentsStep> = {
  args: { initialDocuments: documents, onDocumentsChange: fn(), api: createSpies() },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, canvas }) => {
    const user = userEvent.setup();
    const [firstRemove] = canvas.getAllByRole("button", { name: "Remove" });

    await user.click(firstRemove as HTMLElement);
    await user.click(await within(document.body).findByRole("button", { name: "Delete" }));

    await waitFor(() => expect(canvas.queryByText("police_report.pdf")).toBeNull());
    await expect(args.api.removeFile).toHaveBeenCalledWith(
      expect.objectContaining({ id: "police" }),
    );
    await waitFor(() =>
      expect(args.onDocumentsChange).toHaveBeenLastCalledWith(documents.slice(1)),
    );
  },
};

export const RejectedFiles: StoryObj<typeof DocumentsStep> = {
  args: { initialDocuments: [], api: createSpies() },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, canvas }) => {
    const user = userEvent.setup({ applyAccept: false });
    const input = canvas.getByLabelText(/Police report/);

    const largeFile = new File(["file"], "large.pdf", { type: "application/pdf" });
    Object.defineProperty(largeFile, "size", { value: 20_000_001 });
    await user.upload(input, largeFile);
    await expect(
      await canvas.findByText("This file is too large. Upload a file up to 20 MB."),
    ).toBeVisible();

    await user.upload(input, new File(["file"], "notes.txt", { type: "text/plain" }));
    await expect(
      await canvas.findByText(
        "This file type isn't supported. Upload a PDF, JPEG, PNG, or HEIC file.",
      ),
    ).toBeVisible();

    await expect(args.api.generateUpload).not.toHaveBeenCalled();
  },
};

export const ReviewReport: StoryObj<typeof DocumentsStep> = {
  args: { initialDocuments: [], onNext: fn(), onPrevious: fn() },
  parameters: { a11y: { test: "off" } },
  render,
  play: async ({ args, canvas }) => {
    const user = userEvent.setup();

    await user.click(canvas.getByRole("button", { name: "Review report" }));
    await expect(args.onNext).toHaveBeenCalledWith({});

    await user.click(canvas.getByRole("button", { name: "Previous" }));
    await expect(args.onPrevious).toHaveBeenCalled();
  },
};

const errorSpies = createSpies();

export const Errors: StoryObj<typeof DocumentsStep> = {
  args: { initialDocuments: documents.slice(0, 1), onDocumentsChange: fn(), api: errorSpies },
  render,
  play: async ({ args, canvas }) => {
    const user = userEvent.setup({ applyAccept: false });

    const largeFile = new File(["file"], "large.pdf", { type: "application/pdf" });
    Object.defineProperty(largeFile, "size", { value: 20_000_001 });
    await user.upload(canvas.getByLabelText(/Police report/), largeFile);
    await expect(
      await canvas.findByText("This file is too large. Upload a file up to 20 MB."),
    ).toBeVisible();

    mocked(errorSpies.uploadFile).mockImplementationOnce(uploadError);
    await user.upload(
      canvas.getByLabelText(/Other documents/),
      new File(["file"], "screenshot.png", { type: "image/png" }),
    );
    await expect(await canvas.findByText("We couldn't upload this file. Try again.")).toBeVisible();

    mocked(errorSpies.removeFile).mockImplementationOnce(networkError);
    const [removePoliceReport] = canvas.getAllByRole("button", { name: "Remove" });
    await user.click(removePoliceReport as HTMLElement);
    await user.click(await within(document.body).findByRole("button", { name: "Delete" }));
    await expect(await canvas.findByText("We couldn't remove this file. Try again.")).toBeVisible();

    await expect(args.onDocumentsChange).not.toHaveBeenCalled();
  },
};

export const ErrorsOnMobile: StoryObj<typeof DocumentsStep> = {
  ...Errors,
  render: args => (
    <WithCurrentColor variant="live">
      <StoryPart title="Mobile" style={styles.mobile}>
        <Step {...args} />
      </StoryPart>
    </WithCurrentColor>
  ),
};
