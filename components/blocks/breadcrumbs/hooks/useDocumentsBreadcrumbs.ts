import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

export const useDocumentsBreadcrumbs = () => {
  const { t } = useTranslation();

  return useMemo(
    () => [
      { label: t('common.upload'), url: '/documents/upload' },
      { label: t('documents.allDepartments'), url: '/documents' },
    ],
    [t]
  );
};
