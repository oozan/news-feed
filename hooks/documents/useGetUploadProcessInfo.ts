import { useMemo } from 'react';

import { useDocumentsFindProcessQuery } from '@redux/api/generated/documentsPortalApi';

export const useGetUploadProcessInfo = () => {
  const { currentData, isError, isFetching } = useDocumentsFindProcessQuery();

  const { processId, metadata } = useMemo(() => {
    const { id: idRaw, ...restMetadata } = { ...currentData?.data };

    const id = isError || isFetching ? undefined : idRaw;
    const metadataRaw = isError || isFetching ? undefined : restMetadata;

    return { processId: id, metadata: metadataRaw };
  }, [currentData?.data, isError, isFetching]);

  return {
    isFetching,
    processId,
    metadata,
    isError,
  };
};
