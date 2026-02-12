import clsx from 'clsx';
import { useEffect, useState } from 'react';

import { FileListing } from '../file-listing/file-listing';

import { useGetMetadataByTypes } from '@hooks/documents/useGetMetadataByTypes';
import { FileMetadataResponse } from '@redux/api/generated/documentsPortalApi';

type DocumentType = 'hr' | 'payroll' | 'general' | 'management' | 'finance';
interface AllFilesListingProps {
  types: DocumentType[];
  className?: string;
}

export const AllFilesListing = ({ types, className = '' }: AllFilesListingProps) => {
  const getMetadataByTypes = useGetMetadataByTypes();
  const [selectedFileMetadata, setSelectedFileMetadata] = useState<FileMetadataResponse[]>([]);

  useEffect(() => {
    (async () => {
      const queryResult = await getMetadataByTypes(types);
      setSelectedFileMetadata(queryResult);
    })();
  }, [types, getMetadataByTypes]);

  return (
    <div className={clsx('mt-8', { [className]: true })}>
      {selectedFileMetadata?.length > 0 && <FileListing files={selectedFileMetadata} />}
    </div>
  );
};
