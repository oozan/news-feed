import { useCallback } from 'react';

import {
  FileMetadataResponse,
  useLazyDocumentsGetAllUserAccessibleFilesMetadataQuery,
} from '@redux/api/generated/documentsPortalApi';

export const useGetMetadataByTypes = () => {
  const [getMetadataByType] = useLazyDocumentsGetAllUserAccessibleFilesMetadataQuery();

  return useCallback(
    async (types: string[]) => {
      const results = await Promise.all(types.map((type) => getMetadataByType({ directory: type })));
      return results.reduce((prev, { data }) => [...prev, ...(data?.data ?? [])], [] as FileMetadataResponse[]);
    },
    [getMetadataByType]
  );
};
