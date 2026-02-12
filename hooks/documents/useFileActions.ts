import { useCallback } from 'react';
import { useTranslation } from 'react-i18next';

import { useFileDelete } from './useFileDelete';
import { useFileDownload } from './useFileDownload';
import { useFilePreview } from './useFilePreview';
import { useGetUploadProcessInfo } from './useGetUploadProcessInfo';

import { Action } from '@blocks/action-panel/action-panel.item';

export const useFileActions = (
  setFilePreview: (file: File | undefined) => void,
  setFilePreviewFailed: (isFailed: boolean) => void
) => {
  const { t } = useTranslation();
  const handleFilePreview = useFilePreview(setFilePreview, setFilePreviewFailed);
  const handleFileDownload = useFileDownload();
  const handleFileDelete = useFileDelete();
  const { processId } = useGetUploadProcessInfo();

  return useCallback(
    ({ id, documentType, fileName }: { id: string; documentType: string; fileName: string }): Action[] => {
      return [
        {
          children: t('documents.preview'),
          onClick: () => handleFilePreview({ id, documentType, fileName }),
          isDisabled: false,
        },
        {
          children: t('documents.download'),
          onClick: () => handleFileDownload({ id, documentType, fileName }),
          isDisabled: false,
        },
        {
          children: t('common.delete'),
          onClick: () => handleFileDelete({ id, documentType }),
          isDisabled: !processId,
        },
      ];
    },
    [handleFileDelete, handleFileDownload, handleFilePreview, processId, t]
  );
};
