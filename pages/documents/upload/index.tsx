import { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { Loader } from '@blocks/loader/loader';
import { Heading } from '@elements/heading/heading';
import { useGetUploadProcessInfo } from '@hooks/documents/useGetUploadProcessInfo';
import { Layout } from '@layouts/layout/layout';
import { FileMetadataForm } from '@page-components/documents/file-metadata-form/file-metadata-form';
import { FileUploadForm } from '@page-components/documents/file-upload-form/file-upload-form';
import { UploadFormActions } from '@page-components/documents/upload-form-actions/upload-form-actions';
import { UploadedFilesListing } from '@page-components/documents/uploaded-files-listing/uploaded-files-listing';

export default function DocumentsUpload() {
  const { t } = useTranslation();
  const { processId } = useGetUploadProcessInfo();
  const [isLoading, setIsLoading] = useState(false);
  const [isMetadataValid, setIsMetadataValid] = useState(false);
  const [submittedMetadata, setSubmittedMetadata] = useState<(() => void) | null>(null);

  const handleMetadataChange = useCallback((isValid: boolean, submitMetadata: () => void) => {
    setIsMetadataValid(isValid);
    setSubmittedMetadata(() => submitMetadata);
  }, []);

  const handleReceivedFiles = useCallback(() => {
    if (processId || !isMetadataValid) return;

    submittedMetadata?.();
  }, [isMetadataValid, processId, submittedMetadata]);

  return (
    <Layout heading={t('documents.title')} hasContentWrapperBackground>
      <section className="relative p-4 pb-0">
        <Loader
          hasOverlay
          isLoading={isLoading}
          targetEndpoints={[
            'documentsFindProcess',
            'documentsCreateProcess',
            'documentsCompleteProcess',
            'documentsCancelProcess',
            'documentsDownloadFile',
            'getPdfPreview',
          ]}
        />
        <Heading style="h4">{t('documents.upload')}</Heading>
        <FileMetadataForm onChange={handleMetadataChange} />
        <FileUploadForm
          className="mt-8"
          onReceivedFiles={handleReceivedFiles}
          isFormDisabled={!isMetadataValid}
          setIsLoading={setIsLoading}
        />
        <UploadedFilesListing className="-mx-4 mt-4" />
        <UploadFormActions className="mt-8" />
      </section>
    </Layout>
  );
}
