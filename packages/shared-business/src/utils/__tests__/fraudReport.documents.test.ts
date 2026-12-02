import { describe, expect, test } from "vitest";
import { FraudReportDocument, getGroupFiles, setGroupFiles } from "../fraudReport/documents";
import { FraudReportDocumentPurpose } from "../fraudReport/types";
import { SwanFile } from "../SwanFile";

const file = (id: string): SwanFile => ({
  id,
  name: `${id}.pdf`,
  statusInfo: { status: "Uploaded" },
});

const document = (id: string, purpose: FraudReportDocumentPurpose): FraudReportDocument => ({
  purpose,
  file: file(id),
});

const documents = [
  document("police", "PoliceReport"),
  document("evidence", "FraudEvidence"),
  document("correspondence", "DisputeCorrespondence"),
  document("other", "Other"),
];

describe("getGroupFiles", () => {
  test("lists the police reports in the police report group", () => {
    expect(getGroupFiles(documents, "PoliceReport")).toEqual([file("police")]);
  });

  test("lists every other purpose in the other documents group", () => {
    expect(getGroupFiles(documents, "OtherDocuments")).toEqual([
      file("evidence"),
      file("correspondence"),
      file("other"),
    ]);
  });
});

describe("setGroupFiles", () => {
  test("gives a new file the purpose its group uploads with", () => {
    expect(setGroupFiles([], "PoliceReport", [file("new")])).toEqual([
      document("new", "PoliceReport"),
    ]);
    expect(setGroupFiles([], "OtherDocuments", [file("new")])).toEqual([
      document("new", "FraudEvidence"),
    ]);
  });

  test("keeps the purpose of a file already in the group", () => {
    expect(
      setGroupFiles(documents, "OtherDocuments", [file("correspondence"), file("other")]),
    ).toEqual([
      document("police", "PoliceReport"),
      document("correspondence", "DisputeCorrespondence"),
      document("other", "Other"),
    ]);
  });

  test("keeps the other group's documents when a group changes", () => {
    expect(setGroupFiles(documents, "PoliceReport", [])).toEqual([
      document("evidence", "FraudEvidence"),
      document("correspondence", "DisputeCorrespondence"),
      document("other", "Other"),
    ]);
  });

  test("keeps the file's new status", () => {
    const uploading: SwanFile = {
      id: "new",
      name: "new.pdf",
      statusInfo: { status: "Uploading", progress: 0.5 },
    };

    expect(
      setGroupFiles([{ purpose: "PoliceReport", file: uploading }], "PoliceReport", [file("new")]),
    ).toEqual([document("new", "PoliceReport")]);
  });
});
