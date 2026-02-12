import { useCallback } from 'react';

import { useGetUploadProcessInfo } from '@hooks/documents/useGetUploadProcessInfo';
import { useDocumentsDeleteFileUploadProcessMutation } from '@redux/api/generated/documentsPortalApi';

export const useFileDelete = () => {
  const [deleteFile] = useDocumentsDeleteFileUploadProcessMutation();
  const { processId } = useGetUploadProcessInfo();

  return useCallback(
    async ({ id }: { id: string; documentType: string }) => {
      await deleteFile({
        fileId: id,
        processId: processId ?? '',
      });
    },
    [deleteFile, processId]
  );
};
