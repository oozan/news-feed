import dynamic from 'next/dynamic';

export const PDFViewerDynamic = dynamic(() => import('@blocks/pdf-viewer/pdf-viewer').then((mod) => mod.PDFViewer), {
  ssr: false,
});
