import { useCallback } from 'react';

import { officeFileExtensions } from '@constants/officeFileExtensions';
import { useGetPdfPreviewMutation } from '@redux/api/emptyPortalApi';

export const useGetPdfFile = () => {
  const [downloadPreview] = useGetPdfPreviewMutation();

  return useCallback(
    async (file: File) => {
      if (file.type === 'application/pdf') {
        return Promise.resolve(file);
      }

      if (officeFileExtensions.some((extension) => file.name.toLowerCase().endsWith(extension))) {
        try {
          return await downloadPreview(file).unwrap();
        } catch (error) {
          console.log(error);

          return undefined;
        }
      }

      return undefined;
    },
    [downloadPreview]
  );
};
