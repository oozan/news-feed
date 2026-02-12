import i18next from 'i18next';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';

import { useUser } from '@hooks/useUser';
import { AvailableLanguages, languageResources } from '@i18n/i18n';
import { useUsersControllerGetUserQuery } from '@redux/api/generated/userManagementPortalApi';
import { setLanguage } from '@redux/reducer/app.reducer';
import { useAppSelector } from '@redux/store';

interface HandleLanguageProps {
  children: React.ReactNode;
}

const useHandleLanguageChange = () => {
  const { language } = useAppSelector((state) => state.app);

  useEffect(() => {
    i18next.changeLanguage(language);
  }, [language]);
};

export const HandleLanguage = ({ children }: HandleLanguageProps) => {
  useHandleLanguageChange();
  const dispatch = useDispatch();

  const { id } = useUser();
  const isPortfolioDemo = process.env.NEXT_PUBLIC_PORTFOLIO_DEMO?.toLowerCase() !== 'false';
  const { currentData } = useUsersControllerGetUserQuery({ id }, { skip: !id || isPortfolioDemo });
  const { language } = { ...currentData?.data };

  useEffect(() => {
    if (!language) return;

    if (!languageResources[language as AvailableLanguages]) {
      dispatch(setLanguage('en'));
      return;
    }

    dispatch(setLanguage(language as AvailableLanguages));
  }, [dispatch, language]);

  return <>{children}</>;
};
