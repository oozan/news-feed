import { FetchBaseQueryError } from '@reduxjs/toolkit/dist/query';
import clsx from 'clsx';
import { subMonths } from 'date-fns';
import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';

import { FileUpload } from '@blocks/file-upload/file-upload';
import { Loader } from '@blocks/loader/loader';
import { ToastMessageTypes } from '@blocks/toast/toast';
import { Form } from '@elements/form/form';
import { useGetUploadProcessInfo } from '@hooks/documents/useGetUploadProcessInfo';
import { useDocumentsUploadFileMutation } from '@redux/api/generated/documentsPortalApi';
import { addToastMessage } from '@redux/reducer/notifications.reducer';

interface FileUploadFormProps {
  className?: string;
  onReceivedFiles: () => void;
  isFormDisabled?: boolean;
  setIsLoading?: Dispatch<SetStateAction<boolean>>;
}

interface UploadedFileList {
  file: File;
  id: string;
}

export const FileUploadForm = ({
  className = '',
  onReceivedFiles,
  isFormDisabled,
  setIsLoading,
}: FileUploadFormProps) => {
  const { t } = useTranslation();
  const methods = useForm();
  const { watch, reset, setValue } = methods;
  const { processId } = useGetUploadProcessInfo();
  const dispatch = useDispatch();

  const [filesInUpload, setFilesInUpload] = useState<string[]>([]);
  const [uploadingFileList, setUploadingFileList] = useState<UploadedFileList[]>([]);
  const [hasReceivedFirstFile, setHasReceivedFirstFile] = useState(false);

  const [uploadFiles] = useDocumentsUploadFileMutation();

  const watchUploadedFiles: FileList = watch('files');

  const previousMonth = subMonths(new Date(), 1);

  const defaultPeriodValue = (previousMonth.getMonth() + 1).toString();
  const defaultYearValue = previousMonth.getFullYear();

  useEffect(() => {
    if (!watchUploadedFiles) return;

    const newFiles = Object.values(watchUploadedFiles).map((file) => ({
      id: crypto.randomUUID(),
      file,
    }));

    setUploadingFileList((prev) => [...prev, ...newFiles]);
    setValue('files', null);
  }, [processId, setIsLoading, t, uploadFiles, watchUploadedFiles, setValue]);

  useEffect(() => {
    if (!uploadingFileList.length || !processId) return;

    const newFiles = uploadingFileList.filter(({ id }) => !filesInUpload.includes(id));

    if (!newFiles.length) return;

    setFilesInUpload((prev) => [...prev, ...newFiles.map(({ id }) => id)]);

    const uploadNewFiles = async (fileList: UploadedFileList[]) => {
      fileList.map(async ({ file, id: fileId }) => {
        const formData = new FormData();
        formData.append('file', file);

        try {
          await uploadFiles({
            processId: processId ?? '',
            body: formData as unknown as { file: Blob },
          }).unwrap();
        } catch (e) {
          const error = e as FetchBaseQueryError;

          if (error.status === 409) {
            dispatch(
              addToastMessage({
                type: ToastMessageTypes.ERROR,
                message: t('documents.error.existingFileUploadProcess', { name: file.name }),
              })
            );
          } else {
            dispatch(
              addToastMessage({
                type: ToastMessageTypes.ERROR,
                message: t('documents.error.uploadFailed', { name: file.name }),
              })
            );
          }
        }

        setUploadingFileList((prev) => prev.filter(({ id }) => id !== fileId));
        setFilesInUpload((prev) => prev.filter((id) => id !== fileId));
      });
    };

    uploadNewFiles(newFiles);
  }, [dispatch, filesInUpload, processId, t, uploadFiles, uploadingFileList]);

  useEffect(() => {
    if (uploadingFileList.length > 0 && !hasReceivedFirstFile) {
      onReceivedFiles();
      setHasReceivedFirstFile(true);
    }
  }, [hasReceivedFirstFile, onReceivedFiles, uploadingFileList.length]);

  useEffect(() => {
    if (processId) return;

    reset({ department: '', message: '', period: defaultPeriodValue, year: defaultYearValue });
    setUploadingFileList([]);
    setHasReceivedFirstFile(false);
  }, [defaultPeriodValue, defaultYearValue, processId, reset]);

  return (
    <section className={clsx('', { [className]: true })}>
      <Form methods={methods} onSubmit={() => {}}>
        <FileUpload id="files" isDisabled={isFormDisabled} />
      </Form>
      {processId && (
        <ul
          className={clsx(
            'mt-4 grid min-h-[64px] grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-4 transition-all ',
            {
              'min-h-0': !uploadingFileList.length,
              'mb-4': uploadingFileList.length,
            }
          )}
        >
          {uploadingFileList.map(({ file, id }) => (
            <li
              key={id}
              className="relative flex items-center justify-between gap-1 rounded bg-mystic px-6 py-4 text-sherpa-blue"
              role="status"
            >
              <span className="sr-only">{t('documents.uploadingFile')}:</span>
              <span className="truncate">{file.name}</span>
              <Loader.Icon className="!h-8 !w-8" />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};
