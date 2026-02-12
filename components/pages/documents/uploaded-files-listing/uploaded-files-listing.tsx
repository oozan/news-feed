import clsx from 'clsx';
import { useTranslation } from 'react-i18next';

import { FileListing } from '../file-listing/file-listing';

import { useGetUploadProcessInfo } from '@hooks/documents/useGetUploadProcessInfo';
import { useDocumentsGetFilesFromUploadProcessQuery } from '@redux/api/generated/documentsPortalApi';

interface UploadedFilesListingProps {
  className?: string;
}

export const UploadedFilesListing = ({ className = '' }: UploadedFilesListingProps) => {
  const { processId } = useGetUploadProcessInfo();
  const { t } = useTranslation();

  const { currentData } = useDocumentsGetFilesFromUploadProcessQuery({
    processId: processId ?? '',
  });

  if (!processId) return null;

  return (
    <div className={clsx('', { [className]: true })}>
      {processId && <FileListing files={currentData?.data ?? []} heading={t('documents.fileListing.uploads')} />}
    </div>
  );
};
