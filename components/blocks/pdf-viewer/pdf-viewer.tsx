import clsx from 'clsx';
import { useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';

import { PDFViewerPager } from './pdf-viewer.pager';

import { Dialog } from '@blocks/dialog/dialog';

pdfjs.GlobalWorkerOptions.workerSrc = `/pdf.worker.min.js`;

interface PdfViewerDialogProps {
  children: React.ReactNode;
  onClose?: () => void;
}

export const PdfViewerDialog = ({ children, onClose }: PdfViewerDialogProps) => {
  const [isDialogOpen, setIsDialogOpen] = useState(true);

  return (
    <Dialog
      setIsDialogOpen={setIsDialogOpen}
      isDialogOpen={isDialogOpen}
      hasCloseButton
      className="flex justify-center"
      onDialogClose={onClose}
    >
      {children}
    </Dialog>
  );
};

interface PDFViewerProps {
  className?: string;
  file: Blob;
}

export const PDFViewer = ({ className = '', file }: PDFViewerProps) => {
  const [pageCount, setPageCount] = useState<number>(0);
  const [pageNumber, setPageNumber] = useState(1);

  const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
    setPageCount(numPages);
  };

  return (
    <div className={clsx('', { [className]: true })}>
      <Document file={file} onLoadSuccess={onDocumentLoadSuccess} className="flex flex-col items-center">
        <Page
          pageNumber={pageNumber}
          renderTextLayer={false}
          renderAnnotationLayer={false}
          className="[&>canvas]:!h-auto [&>canvas]:max-w-full"
        />
      </Document>
      <PDFViewerPager className="mt-8" pageCount={pageCount} pageNumber={pageNumber} handlePageChange={setPageNumber} />
    </div>
  );
};

PDFViewer.Dialog = PdfViewerDialog;
