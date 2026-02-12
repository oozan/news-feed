import { useCallback } from 'react';

import { documentsPortalApi } from '@redux/api/generated/documentsPortalApi';
import { blobToFile } from '@utils/file-helper';

const { useLazyDocumentsDownloadFileQuery } = documentsPortalApi;

export const useGetFile = () => {
  const [downloadSelectedFile] = useLazyDocumentsDownloadFileQuery();

  return useCallback(
    async ({ id, fileName }: { id: string; documentType: string; fileName: string }) => {
      const { data } = await downloadSelectedFile({ fileId: id });

      if (!data) return;

      return blobToFile(data as unknown as Blob, fileName);
    },
    [downloadSelectedFile]
  );
};
