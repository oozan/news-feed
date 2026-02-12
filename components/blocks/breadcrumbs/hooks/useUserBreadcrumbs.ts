import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

export const useUserBreadcrumbs = () => {
  const { t } = useTranslation();

  return useMemo(
    () => [
      { label: t('userProfile.editPersonalInformation'), url: '/user/profile/edit' },
      { label: t('userProfile.userProfile'), url: '/user/profile' },
    ],
    [t]
  );
};
