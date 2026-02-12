import clsx from 'clsx';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';

import { Drawer } from '@blocks/drawer/drawer';
import { Loader } from '@blocks/loader/loader';
import { PDFViewerDynamic } from '@blocks/pdf-viewer/pdf-viewer.dynamic';
import { PropertyTable } from '@blocks/property-table/property-table';
import { StatusBadge } from '@blocks/status-badge/status-badge';
import { Tabs } from '@blocks/tabs/tabs';
import { Paragraph } from '@elements/paragraph/paragraph';
import { useFileDownload } from '@hooks/documents/useFileDownload';
import { useFilePreview } from '@hooks/documents/useFilePreview';
import { useUser } from '@hooks/useUser';
import {
  DocumentsDownloadFileMetadataApiResponse,
  useLazyDocumentsDownloadFileMetadataQuery,
} from '@redux/api/generated/documentsPortalApi';
import { clearSelectedFile } from '@redux/reducer/documents.reducer';
import { useAppSelector } from '@redux/store';

type FileDrawerMetadataContentProps = Partial<DocumentsDownloadFileMetadataApiResponse['data']> & {
  className?: string;
  isLoading?: boolean;
};

export const FileDrawerMetadataContent = ({
  className = '',
  isLoading,
  documentType,
  fileName,
  fileMimeType,
  uploadedByUser,
  version,
}: FileDrawerMetadataContentProps) => {
  const { t } = useTranslation();
  const { selectedFileId } = useAppSelector((state) => state.document);
  const downloadFile = useFileDownload();

  if (isLoading) return null;

  const metadataItems = [
    {
      label: t('documents.fileListing.fileName'),
      children: (
        <button
          className="font-bold text-sherpa-blue"
          onClick={() =>
            downloadFile({ documentType: documentType ?? '', fileName: fileName ?? '', id: selectedFileId ?? '' })
          }
        >
          {fileName}
        </button>
      ),
    },
    { label: t('documents.department'), children: documentType },
    { label: t('documents.uploadedBy'), children: uploadedByUser },
    { label: t('documents.fileListing.fileType'), children: fileMimeType },
    {
      label: t('common.status'),
      children: <StatusBadge isNew={version === 1} />,
    },
    {
      label: t('common.version'),
      children: version,
    },
  ];

  return <PropertyTable className={className} items={metadataItems} />;
};

interface FileDrawerPreviewProps {
  className?: string;
  fileName: string;
}

export const FileDrawerPreview = ({ className = '', fileName }: FileDrawerPreviewProps) => {
  const { t } = useTranslation();
  const { selectedFileId, selectedFileDepartment } = useAppSelector((state) => state.document);
  const [filePreview, setFilePreview] = useState<Blob | undefined>();
  const [filePreviewFailed, setFilePreviewFailed] = useState(false);
  const getFilePreview = useFilePreview(setFilePreview, setFilePreviewFailed);

  useEffect(() => {
    if (!selectedFileId) {
      setFilePreview(undefined);
      return;
    }

    getFilePreview({ id: selectedFileId ?? '', documentType: selectedFileDepartment ?? '', fileName });
  }, [fileName, getFilePreview, selectedFileDepartment, selectedFileId]);

  if (filePreviewFailed) return <Paragraph>{t('documents.filePreviewFail')}</Paragraph>;

  return (
    <div className={clsx('', { [className]: true })}>{filePreview && <PDFViewerDynamic file={filePreview} />}</div>
  );
};

interface FileDrawerProps {
  className?: string;
}

export const FileDrawer = ({ className = '' }: FileDrawerProps) => {
  const { t } = useTranslation();
  const { selectedFileId, selectedFileDepartment } = useAppSelector((state) => state.document);
  const dispatch = useDispatch();
  const [getFile, { currentData, isFetching }] = useLazyDocumentsDownloadFileMetadataQuery();
  const { email } = useUser();

  useEffect(() => {
    if (!selectedFileId || !selectedFileDepartment) return;

    getFile({ fileId: selectedFileId }, true);
  }, [email, getFile, selectedFileDepartment, selectedFileId]);

  useEffect(() => {
    if (!selectedFileId) return;

    const fileDrawer = document.getElementById('fileDrawer');

    if (!fileDrawer) return;

    setTimeout(() => {
      const activeTab = fileDrawer.querySelector<HTMLElement>('button[role=tab][aria-selected=true]');
      activeTab?.focus();
    }, 50);
  }, [selectedFileId]);

  const handleDrawerClose = () => {
    dispatch(clearSelectedFile());
    setTimeout(() => {
      document.querySelector<HTMLElement>(`button[data-entity-id="${selectedFileId}"]`)?.focus();
    }, 50);
  };

  if (!currentData) return null;

  const tabs = [
    {
      id: 'preview',
      content: <FileDrawerPreview fileName={currentData.data.fileName ?? ''} />,
      label: t('documents.preview'),
    },
    {
      id: 'metatada',
      content: <FileDrawerMetadataContent isLoading={isFetching} {...currentData?.data} />,
      label: t('documents.metadata'),
    },
  ];

  return (
    <Drawer
      className={clsx('z-50', { [className]: true })}
      onClose={handleDrawerClose}
      isOpen={!!selectedFileId}
      noBackdrop
      id="fileDrawer"
      isFullWidthMobile
    >
      <Tabs key={selectedFileId} tabs={tabs} className="-mt-8 -ml-2" activeIndex={1} />
      <Loader targetEndpoints={['documentsDownloadFileMetadata', 'documentsDownloadFile']} />
    </Drawer>
  );
};
