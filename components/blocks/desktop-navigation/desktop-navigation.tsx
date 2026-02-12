import clsx from 'clsx';
import { t } from 'i18next';

import { DesktopNavigationItem } from '@blocks/desktop-navigation/desktop-navigation.item';
import { BREAKPOINT_NAVIGATION } from '@constants/layout';
import { IconName } from '@elements/icon/icon';
import { useWindowDimensions } from '@hooks/useWindowDimensions';

interface DesktopNavigationProps {
  isCondensed?: boolean;
}

interface NavigationItem {
  label: string;
  url: string;
  icon: IconName;
}

const navigationItems: NavigationItem[] = [
  { label: t('navigation.dashboard'), url: '/', icon: IconName.home },
  { label: t('navigation.messages'), url: '/messages', icon: IconName.comment },
  { label: t('navigation.nanda.long'), url: '/news-and-announcements', icon: IconName.newspaper },
];

export const DesktopNavigation = ({ isCondensed }: DesktopNavigationProps): JSX.Element | null => {
  const { width } = useWindowDimensions();

  const desktopNavigationClasses = clsx('');
  const desktopNavigationListClasses = clsx('');

  if (width < BREAKPOINT_NAVIGATION) {
    return null;
  }

  return (
    <nav className={desktopNavigationClasses} data-testid={'desktop-navigation'}>
      <ul className={desktopNavigationListClasses} data-testid={'desktop-navigation-list'}>
        {navigationItems.map(({ label, url, icon }) => (
          <DesktopNavigationItem iconName={icon} url={url} key={label} hiddenLabel={isCondensed}>
            {label}
          </DesktopNavigationItem>
        ))}
      </ul>
    </nav>
  );
};
