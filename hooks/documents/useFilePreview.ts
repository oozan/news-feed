import { useCallback } from 'react';

import { useGetFile } from './useGetFile';
import { useGetPdfFile } from './useGetPdfFile';

export const useFilePreview = (
  setFilePreview: (file: File | undefined) => void,
  setFilePreviewFailed: (isFailed: boolean) => void
) => {
  const getFile = useGetFile();
  const getPDFFile = useGetPdfFile();

  return useCallback(
    async ({ id, documentType, fileName }: { id: string; documentType: string; fileName: string }) => {
      const file = await getFile({ id, documentType, fileName });

      if (!file) return;

      const pdf = await getPDFFile(file);

      if (!pdf) {
        console.error('No file');
        setFilePreviewFailed(true);
      }

      return setFilePreview(pdf);
    },
    [getFile, getPDFFile, setFilePreview, setFilePreviewFailed]
  );
};
