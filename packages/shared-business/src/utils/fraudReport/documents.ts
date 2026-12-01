import type { Document } from "../../components/SupportingDocumentCollection";
import type { SwanFile } from "../SwanFile";
import type { FraudReportDocumentPurpose } from "./types";

export type FraudReportDocument = Document<FraudReportDocumentPurpose>;

export type FraudReportDocumentGroup = "PoliceReport" | "OtherDocuments";

export const fraudReportDocumentGroups: FraudReportDocumentGroup[] = [
  "PoliceReport",
  "OtherDocuments",
];

const uploadPurposes: Record<FraudReportDocumentGroup, FraudReportDocumentPurpose> = {
  PoliceReport: "PoliceReport",
  OtherDocuments: "FraudEvidence",
};

export const getUploadPurpose = (group: FraudReportDocumentGroup) => uploadPurposes[group];

const getGroup = (purpose: FraudReportDocumentPurpose): FraudReportDocumentGroup =>
  purpose === "PoliceReport" ? "PoliceReport" : "OtherDocuments";

export const getGroupFiles = (
  documents: FraudReportDocument[],
  group: FraudReportDocumentGroup,
): SwanFile[] =>
  documents.filter(({ purpose }) => getGroup(purpose) === group).map(({ file }) => file);

export const setGroupFiles = (
  documents: FraudReportDocument[],
  group: FraudReportDocumentGroup,
  files: SwanFile[],
): FraudReportDocument[] => [
  ...documents.filter(({ purpose }) => getGroup(purpose) !== group),
  ...files.map(file => ({
    file,
    purpose:
      documents.find(document => document.file.id === file.id)?.purpose ?? uploadPurposes[group],
  })),
];
