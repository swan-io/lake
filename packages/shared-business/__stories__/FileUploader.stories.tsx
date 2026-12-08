import { Future, Result } from "@bloodyowl/boxed";
import { Meta, StoryObj } from "@storybook/react";
import { LakeLabel } from "@swan-io/lake/src/components/LakeLabel";
import { StyleSheet } from "react-native";
import { expect, fn, mocked, userEvent, waitFor, within } from "storybook/test";
import { FilesUploader } from "../src/components/FilesUploader";
import { UploadOutputWithId } from "../src/hooks/useFilesUploader";
import { SwanFile } from "../src/utils/SwanFile";
import { StoryBlock, StoryPart } from "./_StoriesComponents";

const styles = StyleSheet.create({
  storyPart: {
    maxWidth: 600,
  },
  mobile: {
    maxWidth: 390,
  },
});

const ACCEPTED_FORMATS = ["application/pdf", "image/png", "image/jpeg", "image/svg+xml"];

export default {
  title: "Forms/FilesUploader",
  component: FilesUploader,
} as Meta<typeof FilesUploader>;

const documents: SwanFile[] = [
  {
    id: crypto.randomUUID(),
    name: "first-document.pdf",
    url: "https://swan.io",
    statusInfo: { status: "Validated" },
  },
  {
    id: crypto.randomUUID(),
    name: "second-document.png",
    statusInfo: { status: "Pending" },
  },
  {
    id: crypto.randomUUID(),
    name: "third-document.jpg",
    statusInfo: { status: "Refused", reasonCode: "Invalid document" },
  },
  {
    id: crypto.randomUUID(),
    name: "third-document.jpg",
    statusInfo: {
      status: "Refused",
      reasonCode: "Invalid document",
      reason: "Quality of the document was too low",
    },
  },
  {
    id: crypto.randomUUID(),
    name: "fourth-document.xls",
    statusInfo: { status: "Uploaded" },
  },
  {
    id: crypto.randomUUID(),
    name: "last-document.png",
    statusInfo: { status: "Uploaded" },
  },
];

export const WithSeveralDocuments = () => {
  return (
    <StoryBlock title="UploadArea with several documents">
      <StoryPart title="" style={styles.storyPart}>
        <LakeLabel
          label="Documents"
          render={id => (
            <FilesUploader
              id={id}
              maxSize={20_000_000}
              icon="document-regular"
              accept={ACCEPTED_FORMATS}
              initialFiles={documents}
              getUploadConfig={() => {}}
              generateUpload={() =>
                Future.value(Result.Ok({ id: crypto.randomUUID(), upload: {} }))
              }
              onRemoveFile={() =>
                Future.make<Result<unknown, unknown>>(resolve => {
                  setTimeout(() => resolve(Result.Ok(undefined)), 1_000);
                })
              }
              uploadFile={({ onProgress }) => {
                return Future.wait(1)
                  .tap(() => onProgress(0.8))
                  .flatMap(() => Future.wait(1200))
                  .map(Result.Ok);
              }}
              formatAndSizeDescription={"20MB max"}
            />
          )}
        />
      </StoryPart>
    </StoryBlock>
  );
};

type FailuresArgs = {
  generateUpload: () => Future<Result<UploadOutputWithId<object>, unknown>>;
  uploadFile: () => Future<Result<unknown, unknown>>;
  onRemoveFile: (file: SwanFile) => Future<Result<unknown, unknown>>;
};

const networkError = <Value,>() => Future.value(Result.Error<Value, unknown>("network"));

export const UploadAndRemovalFailures: StoryObj<FailuresArgs> = {
  args: {
    generateUpload: fn(() => Future.value(Result.Ok({ id: crypto.randomUUID(), upload: {} }))),
    uploadFile: fn(() => Future.value(Result.Ok<unknown, unknown>(undefined))),
    onRemoveFile: fn(() => Future.value(Result.Ok<unknown, unknown>(undefined))),
  },
  parameters: { a11y: { test: "off" } },
  render: ({ generateUpload, uploadFile, onRemoveFile }) => (
    <StoryBlock title="Upload and removal failures">
      <StoryPart title="" style={styles.storyPart}>
        <LakeLabel
          label="Documents"
          render={id => (
            <FilesUploader
              id={id}
              maxSize={20_000_000}
              icon="document-regular"
              accept={ACCEPTED_FORMATS}
              initialFiles={[
                { id: "saved", name: "saved.pdf", statusInfo: { status: "Uploaded" } },
              ]}
              getUploadConfig={() => {}}
              generateUpload={generateUpload}
              uploadFile={uploadFile}
              onRemoveFile={onRemoveFile}
              formatAndSizeDescription="20MB max"
            />
          )}
        />
      </StoryPart>
    </StoryBlock>
  ),
  play: async ({ args, canvas }) => {
    const user = userEvent.setup();
    const input = canvas.getByLabelText("Documents");
    const uploadFailed = "We couldn't upload this file. Try again.";

    mocked(args.uploadFile).mockImplementationOnce(networkError);
    await user.upload(input, new File(["file"], "report.pdf", { type: "application/pdf" }));
    await expect(await canvas.findByText(uploadFailed)).toBeVisible();
    await expect(canvas.getByText("report.pdf")).toBeVisible();

    await user.upload(input, new File(["file"], "later.pdf", { type: "application/pdf" }));
    await expect(await canvas.findByText("later.pdf")).toBeVisible();

    await user.click(canvas.getByRole("button", { name: "Try again" }));
    await waitFor(() => expect(canvas.queryByText(uploadFailed)).toBeNull());
    await expect(
      canvas.getAllByText(/^(saved|report|later)\.pdf$/).map(({ textContent }) => textContent),
    ).toEqual(["saved.pdf", "report.pdf", "later.pdf"]);
    await expect(args.generateUpload).toHaveBeenCalledTimes(3);

    mocked(args.generateUpload).mockImplementationOnce(networkError);
    await user.upload(input, new File(["file"], "draft.pdf", { type: "application/pdf" }));
    await expect(await canvas.findByText(uploadFailed)).toBeVisible();

    const removeButtons = canvas.getAllByRole("button", { name: "Remove" });
    await user.click(removeButtons[removeButtons.length - 1] as HTMLElement);
    await waitFor(() => expect(canvas.queryByText("draft.pdf")).toBeNull());
    await expect(canvas.queryByText(uploadFailed)).toBeNull();
    await expect(args.onRemoveFile).not.toHaveBeenCalled();

    const removeFailed = "We couldn't remove this file. Try again.";
    mocked(args.onRemoveFile).mockImplementationOnce(networkError);
    await user.click(canvas.getAllByRole("button", { name: "Remove" })[0] as HTMLElement);
    await user.click(await within(document.body).findByRole("button", { name: "Delete" }));
    await expect(await canvas.findByText(removeFailed)).toBeVisible();
    await expect(canvas.getByText("saved.pdf")).toBeVisible();

    await user.click(canvas.getByRole("button", { name: "Try again" }));
    await waitFor(() => expect(canvas.queryByText("saved.pdf")).toBeNull());
    await expect(args.onRemoveFile).toHaveBeenCalledTimes(2);
  },
};

const LONG_FILE_NAME = "police_report_klaus_lundi_2026_11_04_signed_copy.pdf";

type LongFileArgs = { showIds: boolean };

const expectButtonsClickable = async (canvas: ReturnType<typeof within>) => {
  for (const label of ["Open", "Remove"]) {
    const button = canvas.getByRole("button", { name: label });
    const { left, top, width, height } = button.getBoundingClientRect();

    await expect(
      button.contains(document.elementFromPoint(left + width / 2, top + height / 2)),
    ).toBe(true);
  }
};

export const LongFileNameOnMobile: StoryObj<LongFileArgs> = {
  args: { showIds: false },
  render: ({ showIds }) => (
    <StoryBlock title="Long file name on mobile">
      <StoryPart title="" style={styles.mobile}>
        <LakeLabel
          label="Documents"
          render={id => (
            <FilesUploader
              id={id}
              showIds={showIds}
              maxSize={20_000_000}
              icon="document-regular"
              accept={ACCEPTED_FORMATS}
              initialFiles={[
                {
                  id: "3f2c9a6e-7b1d-4e58-9c0a-5d2f8b7e1a44",
                  name: LONG_FILE_NAME,
                  url: "https://swan.io",
                  statusInfo: { status: "Uploaded" },
                },
              ]}
              getUploadConfig={() => {}}
              generateUpload={() =>
                Future.value(Result.Ok({ id: crypto.randomUUID(), upload: {} }))
              }
              uploadFile={() => Future.value(Result.Ok<unknown, unknown>(undefined))}
              onRemoveFile={() => Future.value(Result.Ok<unknown, unknown>(undefined))}
            />
          )}
        />
      </StoryPart>
    </StoryBlock>
  ),
  play: async ({ canvas }) => {
    await expectButtonsClickable(canvas);

    const name = canvas.getByText(LONG_FILE_NAME);
    await expect(name.scrollWidth).toBeGreaterThan(name.clientWidth);
  },
};

export const LongIdOnMobile: StoryObj<LongFileArgs> = {
  ...LongFileNameOnMobile,
  args: { showIds: true },
  parameters: { a11y: { config: { rules: [{ id: "color-contrast-enhanced", enabled: false }] } } },
  play: async ({ canvas }) => {
    await expectButtonsClickable(canvas);

    const id = canvas.getByText(/^ID: /);
    await expect(id.scrollWidth).toBeGreaterThan(id.clientWidth);

    const copyIcon = id.parentElement?.querySelector("svg");
    await expect(copyIcon).toBeVisible();
    await expect(copyIcon?.getBoundingClientRect().right).toBeLessThanOrEqual(
      canvas.getByRole("button", { name: "Open" }).getBoundingClientRect().left,
    );
  },
};
