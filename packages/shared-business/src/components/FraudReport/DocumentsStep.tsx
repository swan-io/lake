import { LakeLabel } from "@swan-io/lake/src/components/LakeLabel";
import { Space } from "@swan-io/lake/src/components/Space";
import { Tile } from "@swan-io/lake/src/components/Tile";
import { Fragment, useEffect, useLayoutEffect, useRef } from "react";
import { match } from "ts-pattern";
import {
  MAX_SUPPORTING_DOCUMENT_UPLOAD_SIZE,
  MAX_SUPPORTING_DOCUMENT_UPLOAD_SIZE_MB,
} from "../../constants/uploads";
import type { FraudReportApi } from "../../utils/fraudReport/api";
import {
  FraudReportDocument,
  FraudReportDocumentGroup,
  fraudReportDocumentGroups,
  getGroupFiles,
  getUploadPurpose,
  setGroupFiles,
} from "../../utils/fraudReport/documents";
import { t } from "../../utils/i18n";
import { FilesUploader } from "../FilesUploader";
import { uploadSupportingDocumentFile } from "../SupportingDocumentCollection";
import { FraudReportFooter, FraudReportStepProps } from "./FraudReportLayout";

const ACCEPTED_FORMATS = ["application/pdf", "image/jpeg", "image/png", "image/heic"];

type Props = FraudReportStepProps<never> & {
  supportingDocumentCollectionId: string;
  api: Pick<FraudReportApi, "generateUpload" | "uploadFile" | "removeFile">;
  initialDocuments: FraudReportDocument[];
  onDocumentsChange: (documents: FraudReportDocument[]) => void;
  onUploadingChange: (group: FraudReportDocumentGroup, uploading: boolean) => void;
  onPrevious: () => void;
  loading?: boolean;
};

const isSameDocuments = (documents: FraudReportDocument[], others: FraudReportDocument[]) =>
  documents.length === others.length &&
  documents.every(document =>
    others.some(({ file, purpose }) => file === document.file && purpose === document.purpose),
  );

const getGroupText = (group: FraudReportDocumentGroup) =>
  match(group)
    .with("PoliceReport", () => ({
      label: t("fraudReport.documents.policeReport"),
      description: t("fraudReport.documents.policeReportDescription"),
    }))
    .with("OtherDocuments", () => ({
      label: t("fraudReport.documents.otherDocuments"),
      description: t("fraudReport.documents.otherDocumentsDescription"),
    }))
    .exhaustive();

export const DocumentsStep = ({
  supportingDocumentCollectionId,
  api,
  initialDocuments,
  onDocumentsChange,
  onUploadingChange,
  onNext,
  onPrevious,
  loading,
}: Props) => {
  const documentsRef = useRef(initialDocuments);
  const onUploadingChangeRef = useRef(onUploadingChange);

  useLayoutEffect(() => {
    onUploadingChangeRef.current = onUploadingChange;
  });

  // An unmounted step's uploads are closed: they must not keep blocking the flow
  useEffect(
    () => () => {
      fraudReportDocumentGroups.forEach(group => onUploadingChangeRef.current(group, false));
    },
    [],
  );

  return (
    <>
      <Tile
        title={t("fraudReport.documents.title")}
        description={t("fraudReport.documents.description")}
      >
        {fraudReportDocumentGroups.map((group, index) => {
          const { label, description } = getGroupText(group);

          return (
            <Fragment key={group}>
              {index > 0 ? <Space height={24} /> : null}

              <LakeLabel
                label={label}
                optionalLabel={t("common.optional")}
                description={description}
                render={id => (
                  <FilesUploader
                    id={id}
                    accept={ACCEPTED_FORMATS}
                    maxSize={MAX_SUPPORTING_DOCUMENT_UPLOAD_SIZE}
                    icon="document-regular"
                    formatAndSizeDescription={t("fraudReport.documents.formats", {
                      maxSizeMB: MAX_SUPPORTING_DOCUMENT_UPLOAD_SIZE_MB,
                    })}
                    initialFiles={getGroupFiles(initialDocuments, group)}
                    getUploadConfig={file => ({
                      fileName: file.name,
                      purpose: getUploadPurpose(group),
                    })}
                    generateUpload={input =>
                      api.generateUpload({ supportingDocumentCollectionId, ...input })
                    }
                    uploadFile={api.uploadFile ?? uploadSupportingDocumentFile}
                    onRemoveFile={api.removeFile}
                    onChange={files => {
                      onUploadingChange(
                        group,
                        files.some(({ statusInfo }) => statusInfo.status === "Uploading"),
                      );
                      const documents = setGroupFiles(
                        documentsRef.current,
                        group,
                        files.filter(({ statusInfo }) => statusInfo.status !== "Uploading"),
                      );

                      if (!isSameDocuments(documents, documentsRef.current)) {
                        documentsRef.current = documents;
                        onDocumentsChange(documents);
                      }
                    }}
                  />
                )}
              />
            </Fragment>
          );
        })}
      </Tile>

      <FraudReportFooter
        onPrevious={onPrevious}
        onNext={() => onNext({})}
        loading={loading}
        nextLabel={t("fraudReport.documents.reviewReport")}
      />
    </>
  );
};
