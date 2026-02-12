import clsx from 'clsx';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { FileDrawer } from '../file-drawer/file-drawer';

import { FileListingRow } from './file-listing.row';
import { FileListingTableHead } from './file-listing.tableHead';

import { Dialog } from '@blocks/dialog/dialog';
import { Loader } from '@blocks/loader/loader';
import { PDFViewer } from '@blocks/pdf-viewer/pdf-viewer';
import { PDFViewerDynamic } from '@blocks/pdf-viewer/pdf-viewer.dynamic';
import { Heading } from '@elements/heading/heading';
import { useFileActions } from '@hooks/documents/useFileActions';
import { FileMetadataResponse } from '@redux/api/generated/documentsPortalApi';

interface FileListingProps {
  className?: string;
  files: FileMetadataResponse[];
  heading?: string;
}

export const FileListing = ({ className = '', files, heading }: FileListingProps) => {
  const [filePreview, setFilePreview] = useState<Blob | undefined>();
  const [filePreviewFailed, setFilePreviewFailed] = useState(false);
  const { t } = useTranslation();

  const getFileActions = useFileActions(setFilePreview, setFilePreviewFailed);

  return (
    <>
      {heading && (
        <Heading style="h5" className="mb-2 inline-flex items-center gap-2 pl-4 lg:text-port-gore">
          {heading}
          <Loader targetEndpoints={['documentsGetFilesFromUploadProcess']} iconClassName="h-6 w-6" isInline />
        </Heading>
      )}
      <table
        className={clsx('max-lg:flex max-lg:bg-wild-sand lg:w-full', { [className]: true })}
        data-testid="filelist"
      >
        <FileListingTableHead />
        <tbody className="max-lg:w-full max-lg:space-y-2">
          {files.map((file) => {
            const { id, documentType, fileName } = file;
            const actions = getFileActions({ id, documentType, fileName });

            return <FileListingRow key={id} {...file} actions={actions} />;
          })}
        </tbody>
      </table>
      <Dialog isDialogOpen={filePreviewFailed} setIsDialogOpen={setFilePreviewFailed} hasCloseButton>
        {t('documents.filePreviewFail')}
      </Dialog>
      <FileDrawer />
      {filePreview && (
        <PDFViewer.Dialog
          onClose={() => {
            setFilePreview(undefined);
          }}
        >
          <PDFViewerDynamic file={filePreview} />
        </PDFViewer.Dialog>
      )}
    </>
  );
};
