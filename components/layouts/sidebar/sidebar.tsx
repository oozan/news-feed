import clsx from 'clsx';

import { DesktopNavigation } from '@blocks/desktop-navigation/desktop-navigation';
import { BREAKPOINT_NAVIGATION } from '@constants/layout';
import { Logo } from '@elements/logo/logo';
import { useWindowDimensions } from '@hooks/useWindowDimensions';

interface SidebarProps {
  className?: string;
  testId?: string;
  isCondensed?: boolean;
}

export const Sidebar = ({ testId, className = '', isCondensed }: SidebarProps): JSX.Element | null => {
  const { width } = useWindowDimensions();

  const sidebarClasses = clsx(
    'relative z-[100] bg-sherpa-blue transition-all after:absolute after:inset-y-0 after:right-0 after:ml-[-100vw] after:bg-sherpa-blue after:pr-[100vw]',
    { [className]: true, ['w-[80px]']: isCondensed, ['w-[240px]']: !isCondensed }
  );

  if (width < BREAKPOINT_NAVIGATION) {
    return null;
  }

  return (
    <aside className={sidebarClasses} data-testid={testId ?? 'sidebar'}>
      <section className="sticky top-0 z-10">
        <div className="flex h-[80px] items-center justify-center">
          <Logo
            className={clsx('text-stark-white', { ['w-[31px]']: isCondensed, ['w-[140px]']: !isCondensed })}
            testId="sidebar-logo"
            isCondensed={isCondensed}
          />
        </div>
        <DesktopNavigation isCondensed={isCondensed} />
      </section>
    </aside>
  );
};
