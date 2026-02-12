import dynamic from 'next/dynamic';

export const TextEditorDynamic = dynamic(
  () => import('@blocks/text-editor/text-editor').then((mod) => mod.TextEditor),
  {
    ssr: false,
  }
);
