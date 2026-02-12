import clsx from 'clsx';
import { useRouter } from 'next/router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';

import { Dialog } from '@blocks/dialog/dialog';
import { DialogText } from '@blocks/dialog/dialog.text';
import { Button } from '@elements/button/button';
import { useGetUploadProcessInfo } from '@hooks/documents/useGetUploadProcessInfo';
import {
  useDocumentsCancelProcessMutation,
  useDocumentsCompleteProcessMutation,
  useDocumentsGetFilesFromUploadProcessQuery,
} from '@redux/api/generated/documentsPortalApi';
import { setProcessConfirmStatus } from '@redux/reducer/documents.reducer';

interface UploadFormActionsProps {
  className?: string;
}

export const UploadFormActions = ({ className = '' }: UploadFormActionsProps) => {
  const { t } = useTranslation();
  const { processId } = useGetUploadProcessInfo();
  const router = useRouter();
  const dispatch = useDispatch();

  const [cancelProcess] = useDocumentsCancelProcessMutation();
  const [confirmProcess] = useDocumentsCompleteProcessMutation();
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const { currentData } = useDocumentsGetFilesFromUploadProcessQuery({
    processId: processId ?? '',
  });

  const processActionArguments = {
    processId: processId ?? '',
  };

  const handleDialogResume = () => {
    setIsDialogOpen(false);
  };

  const handleDialogCancelProcess = async () => {
    await cancelProcess(processActionArguments);
    router.push('/');
  };

  const handleConfirmProcess = async () => {
    try {
      await confirmProcess(processActionArguments);
      dispatch(setProcessConfirmStatus(true));
      router.push('/documents');
    } catch (e) {
      console.error(e);
      dispatch(setProcessConfirmStatus(false));
    }
  };

  return (
    <div
      className={clsx(
        'bottom-[56px] z-10 -mx-4 flex flex-wrap gap-4 bg-white/90 px-4 py-8 lg:bottom-0 lg:justify-end',
        {
          [className]: true,
          ['sticky']: processId,
        }
      )}
    >
      <Dialog setIsDialogOpen={setIsDialogOpen} isDialogOpen={isDialogOpen}>
        <DialogText label={t('documents.cancelDialog.title')}>{t('documents.cancelDialog.description')}</DialogText>
        <div className="mt-6 grid grid-cols-2 gap-4">
          <Button variant="secondary" onClick={handleDialogCancelProcess}>
            {t('documents.cancelDialog.cancel')}
          </Button>
          <Button onClick={handleDialogResume}>{t('documents.cancelDialog.ok')}</Button>
        </div>
      </Dialog>
      <Button
        className="max-lg:w-full lg:order-2"
        onClick={handleConfirmProcess}
        isDisabled={!currentData?.data.length}
      >
        {t('documents.confirmUpload')}
      </Button>
      <Button
        className="max-lg:w-full"
        onClick={() => setIsDialogOpen(true)}
        isDisabled={!processId}
        variant="secondary"
      >
        {t('common.cancel')}
      </Button>
    </div>
  );
};
