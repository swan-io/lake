import { Future, Result } from "@bloodyowl/boxed";
import { act, renderHook } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import type { SwanFile } from "../../utils/SwanFile";
import { Config, UploadOutputWithId, useFilesUploader } from "../useFilesUploader";

type UploadInput = { fileName: string };
type UploadConfig = Config<UploadInput, string, string, string>;
type GenerateUploadResult = Result<UploadOutputWithId<string>, string>;

const pdf = (name: string) => new File(["file"], name, { type: "application/pdf" });

const uploaded = (id: string, name: string): SwanFile => ({
  id,
  name,
  statusInfo: { status: "Uploaded" },
});

const generated = (id: string) =>
  Future.value(Result.Ok<UploadOutputWithId<string>, string>({ id, upload: "" }));

const failure = <Value>() => Future.value(Result.Error<Value, string>("network"));

const render = ({
  initialFiles = [],
  generateUpload = vi.fn<UploadConfig["generateUpload"]>(() => generated("server")),
  uploadFile = vi.fn<UploadConfig["uploadFile"]>(() => Future.value(Result.Ok(undefined))),
}: Partial<UploadConfig>) =>
  renderHook(() =>
    useFilesUploader<UploadInput, string, string, string>({
      initialFiles,
      generateUpload,
      uploadFile,
    }),
  );

const statuses = (files: SwanFile[]) =>
  files.map(({ name, statusInfo }) => `${name} ${statusInfo.status}`);

describe("useFilesUploader", () => {
  test("shows a file as uploading before generateUpload answers, then keeps its place", () => {
    let answer: (result: GenerateUploadResult) => void = () => {};
    const { result } = render({
      initialFiles: [uploaded("saved", "saved.pdf")],
      generateUpload: () =>
        Future.make(resolve => {
          answer = resolve;
        }),
    });

    act(() => {
      result.current.upload({ fileName: "report.pdf" }, pdf("report.pdf"));
    });
    expect(statuses(result.current.files)).toEqual(["saved.pdf Uploaded", "report.pdf Uploading"]);

    act(() => answer(Result.Ok({ id: "server", upload: "" })));
    expect(result.current.files).toEqual([
      uploaded("saved", "saved.pdf"),
      uploaded("server", "report.pdf"),
    ]);
  });

  test("keeps a file whose upload couldn't start, and retries it", () => {
    const generateUpload = vi
      .fn<UploadConfig["generateUpload"]>(() => generated("server"))
      .mockImplementationOnce(failure);
    const { result } = render({ generateUpload });

    act(() => {
      result.current.upload({ fileName: "report.pdf" }, pdf("report.pdf"));
    });
    expect(statuses(result.current.files)).toEqual(["report.pdf UploadFailed"]);

    act(() => result.current.retry(result.current.files[0]?.id ?? ""));
    expect(result.current.files).toEqual([uploaded("server", "report.pdf")]);
    expect(generateUpload).toHaveBeenCalledTimes(2);
  });

  test("keeps a file whose upload failed, with the ID generateUpload gave", () => {
    const uploadFile = vi
      .fn<UploadConfig["uploadFile"]>(() => Future.value(Result.Ok(undefined)))
      .mockImplementationOnce(failure);
    const { result } = render({ uploadFile });

    act(() => {
      result.current.upload({ fileName: "report.pdf" }, pdf("report.pdf"));
    });
    expect(result.current.files).toEqual([
      { id: "server", name: "report.pdf", statusInfo: { status: "UploadFailed" } },
    ]);
  });

  test("retries a failed file in its place in the list", () => {
    const uploadFile = vi
      .fn<UploadConfig["uploadFile"]>(() => Future.value(Result.Ok(undefined)))
      .mockImplementationOnce(failure);
    let nextId = 0;
    const { result } = render({
      initialFiles: [uploaded("saved", "saved.pdf")],
      generateUpload: () => generated(`server-${++nextId}`),
      uploadFile,
    });

    act(() => {
      result.current.upload({ fileName: "report.pdf" }, pdf("report.pdf"));
    });
    act(() => {
      result.current.upload({ fileName: "later.pdf" }, pdf("later.pdf"));
    });
    expect(statuses(result.current.files)).toEqual([
      "saved.pdf Uploaded",
      "report.pdf UploadFailed",
      "later.pdf Uploaded",
    ]);

    act(() => result.current.retry("server-1"));
    expect(statuses(result.current.files)).toEqual([
      "saved.pdf Uploaded",
      "report.pdf Uploaded",
      "later.pdf Uploaded",
    ]);
  });

  test("replaces a listed file when generateUpload gives its ID again", () => {
    const { result } = render({
      initialFiles: [uploaded("document", "old.pdf")],
      generateUpload: () => generated("document"),
    });

    act(() => {
      result.current.upload({ fileName: "new.pdf" }, pdf("new.pdf"));
    });
    expect(result.current.files).toEqual([uploaded("document", "new.pdf")]);
  });
});
