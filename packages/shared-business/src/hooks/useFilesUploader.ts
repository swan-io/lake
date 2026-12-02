import { Future, Result } from "@bloodyowl/boxed";
import { useCallback, useRef, useState } from "react";
import { v4 as uuid } from "uuid";
import { SwanFile } from "../utils/SwanFile";

export type UploadFileInput<UploadOutput> = {
  id: string;
  upload: UploadOutput;
  file: File;
  onProgress: (progress: number) => void;
};

export type UploadOutputWithId<UploadOutput> = { id: string; upload: UploadOutput };

export type Config<UploadInput, UploadOutput, GenerateUploadError, UploadFileError> = {
  initialFiles: SwanFile[];
  // Takes a configuration and outputs the needed input for the actual upload
  // It also provides an ID that's required to keep track of the file
  generateUpload: (
    config: UploadInput,
  ) => Future<Result<UploadOutputWithId<UploadOutput>, GenerateUploadError>>;
  // Effectively uploads the file
  uploadFile: (config: UploadFileInput<UploadOutput>) => Future<Result<unknown, UploadFileError>>;
  onError?: (error: GenerateUploadError | UploadFileError) => void;
};

export const useFilesUploader = <UploadInput, UploadOutput, GenerateUploadError, UploadFileError>(
  config: Config<UploadInput, UploadOutput, GenerateUploadError, UploadFileError>,
) => {
  const [files, setFiles] = useState(config.initialFiles);
  const failedUploads = useRef(new Map<string, { uploadInput: UploadInput; file: File }>());

  const add = useCallback((fileToAdd: SwanFile) => {
    setFiles(files => {
      if (files.some(item => item.id === fileToAdd.id)) {
        return files.map(item => (item.id === fileToAdd.id ? fileToAdd : item));
      } else {
        return [...files, fileToAdd];
      }
    });
  }, []);

  const setFailed = useCallback(
    (id: string, uploadInput: UploadInput, file: File) => {
      failedUploads.current.set(id, { uploadInput, file });
      add({ id, name: file.name, statusInfo: { status: "UploadFailed" } });
    },
    [add],
  );

  const upload = useCallback(
    (uploadInput: UploadInput, file: File, placeholderId: string = uuid()) => {
      add({ id: placeholderId, name: file.name, statusInfo: { status: "Uploading", progress: 0 } });

      return config
        .generateUpload(uploadInput)
        .tapError(error => {
          if (config.onError != null) {
            config.onError(error);
          }
          setFailed(placeholderId, uploadInput, file);
        })
        .flatMapOk(({ upload, id }) => {
          setFiles(files => {
            const uploadingFile: SwanFile = {
              id,
              statusInfo: { status: "Uploading", progress: 0 },
              name: file.name,
            };

            return files
              .filter(file => file.id !== id || file.id === placeholderId)
              .map(file => (file.id === placeholderId ? uploadingFile : file));
          });

          const onProgress = (progress: number) => {
            setFiles(files =>
              files.map(file => {
                // A late progress report (upload is faster than fake progress bar)
                // must not revert a file that already finished uploading
                if (file.id !== id || file.statusInfo.status !== "Uploading") {
                  return file;
                }
                return {
                  ...file,
                  statusInfo: { status: "Uploading", progress },
                };
              }),
            );
          };

          return config
            .uploadFile({
              id,
              upload,
              file,
              onProgress,
            })
            .tapOk(() => {
              setFiles(files =>
                files.map(file => {
                  if (file.id !== id) {
                    return file;
                  }
                  return {
                    ...file,
                    statusInfo: { status: "Uploaded" },
                  };
                }),
              );
            })
            .tapError(error => {
              if (config.onError != null) {
                config.onError(error);
              }
              setFailed(id, uploadInput, file);
            });
        });
    },
    [add, config, setFailed],
  );

  const remove = useCallback((id: string) => {
    failedUploads.current.delete(id);
    setFiles(files => files.filter(file => file.id !== id));
  }, []);

  const retry = useCallback(
    (id: string) => {
      const failedUpload = failedUploads.current.get(id);
      if (failedUpload != null) {
        failedUploads.current.delete(id);
        upload(failedUpload.uploadInput, failedUpload.file, id);
      }
    },
    [upload],
  );

  return {
    files,
    upload,
    remove,
    retry,
    add,
  };
};
