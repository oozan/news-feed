import clsx from 'clsx';

import { Heading } from '@elements/heading/heading';
import { Logo } from '@elements/logo/logo';
import { Container } from '@layouts/container/container';
import { HeaderActions } from '@layouts/header/header.actions';

interface HeaderProps {
  heading?: string;
  className?: string;
  hasCondensedSidebar?: boolean;
}

export const Header = ({ heading, className = '', hasCondensedSidebar }: HeaderProps): JSX.Element => {
  const headerClasses = clsx('fixed inset-x-0 top-0 z-[100] h-[56px] bg-mystic lg:h-[80px]', {
    [className]: true,
  });

  return (
    <header className={headerClasses} data-testid={'header'}>
      <Container
        className={clsx('relative z-10 grid h-full grid-cols-[auto,1fr,auto] items-center gap-4', {
          ['lg:pl-[256px]']: !hasCondensedSidebar,
          ['lg:pl-[96px]']: hasCondensedSidebar,
        })}
        variant="large"
      >
        <Logo isCondensed className="w-6 lg:hidden" />
        {heading && (
          <Heading
            className="truncate text-sherpa-blue max-lg:text-[length:var(--font-size-heading-6)]"
            variant="h1"
            style="h4"
          >
            {heading}
          </Heading>
        )}
        <HeaderActions className="col-start-3" />
      </Container>
    </header>
  );
};
