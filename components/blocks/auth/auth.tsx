import { signIn, useSession } from 'next-auth/react';
import { useTranslation } from 'react-i18next';

import { Button } from '@elements/button/button';
import { Heading } from '@elements/heading/heading';
import { Logo } from '@elements/logo/logo';

interface AuthProps {
  children?: React.ReactNode;
}

export const Auth = ({ children }: AuthProps) => {
  const { data: session } = useSession();
  const isUser = session?.user;
  const { t } = useTranslation();
  const isPortfolioDemo = process.env.NEXT_PUBLIC_PORTFOLIO_DEMO?.toLowerCase() !== 'false';

  if (isPortfolioDemo) {
    return children as React.ReactElement;
  }

  if (isUser) {
    return children as React.ReactElement;
  }

  const handleClick = () => {
    signIn('auth0', undefined, { prompt: 'login' });
  };

  return (
    <section
      className="flex h-screen w-screen items-center justify-center bg-[#f8f6f6] px-4 lg:px-6"
      data-testid="auth-login-flow-start"
    >
      <div className="w-full max-w-[400px] rounded-md bg-white p-10 text-center shadow-lg">
        <Logo />
        <Heading variant="h1" style="h3" className="mt-6 mb-4">
          {t('loginPage.title')}
        </Heading>
        <Button onClick={handleClick} className="w-full justify-center">
          {t('common.login')}
        </Button>
      </div>
    </section>
  );
};
