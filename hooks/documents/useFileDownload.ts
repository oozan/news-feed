import { useCallback } from 'react';

import { useGetFile } from './useGetFile';

import { downloadFile } from '@utils/file-helper';

export const useFileDownload = () => {
  const getFile = useGetFile();

  return useCallback(
    async ({ id, documentType, fileName }: { id: string; documentType: string; fileName: string }) => {
      const file = await getFile({ id, documentType, fileName });

      if (!file) return;

      downloadFile(file);
    },
    [getFile]
  );
};
