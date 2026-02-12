import clsx from 'clsx';

import { MobileNavigation } from '@blocks/mobile-navigation/mobile-navigation';
import { OrganizationSelector } from '@blocks/organization-selector/organization-selector';
import { ToastContainer } from '@blocks/toast/toast.container';
import { useUser } from '@hooks/useUser';
import { Container } from '@layouts/container/container';
import { Header } from '@layouts/header/header';
import { Sidebar } from '@layouts/sidebar/sidebar';

export interface LayoutProps {
  heading?: string;
  children: React.ReactNode;
  testId?: string;
  hasCondensedSidebar?: boolean;
  hasContentWrapperBackground?: boolean;
}

export const Layout = ({
  heading,
  children,
  testId,
  hasCondensedSidebar,
  hasContentWrapperBackground,
}: LayoutProps): JSX.Element => {
  const layoutClasses = clsx(
    'relative mx-auto min-h-screen max-w-[1440px] lg:grid lg:grid-cols-[240px,1fr] lg:grid-rows-[80px,1fr]',
    {
      ['lg:grid-cols-[80px,1fr]']: hasCondensedSidebar,
      ['lg:grid-cols-[240px,1fr]']: !hasCondensedSidebar,
    }
  );
  const mainClasses = clsx('max-lg:mt-14 lg:row-start-2');
  const { organization } = useUser();

  return (
    <section className={layoutClasses} data-testid={testId}>
      <Header heading={heading} hasCondensedSidebar={hasCondensedSidebar} />
      <Sidebar className="row-span-2 row-start-1 max-lg:hidden" isCondensed={hasCondensedSidebar} />
      <main className={mainClasses} data-testid="main">
        <Container className="h-full pt-6 pb-24" variant={hasCondensedSidebar ? 'large' : 'default'}>
          <ToastContainer className="mb-6" />
          {hasContentWrapperBackground ? (
            <div className="rounded-md border border-port-gore/10 bg-white">{children}</div>
          ) : (
            children
          )}
        </Container>
      </main>
      {!organization && <OrganizationSelector />}
      <MobileNavigation />
    </section>
  );
};
