import clsx from 'clsx';
import { useTranslation } from 'react-i18next';

import { MobileNavigationItem } from '@blocks/mobile-navigation/mobile-navigation.item';
import { BREAKPOINT_NAVIGATION } from '@constants/layout';
import { IconName } from '@elements/icon/icon';
import { useWindowDimensions } from '@hooks/useWindowDimensions';

export const MobileNavigation = (): JSX.Element | null => {
  const { t } = useTranslation();
  const { width } = useWindowDimensions();
  const mobileNavigationClasses = clsx('fixed inset-x-0 bottom-0 z-50 h-[56px] bg-sherpa-blue lg:hidden');
  const mobileNavigationListClasses = clsx('grid h-full grid-cols-3');
  if (width >= BREAKPOINT_NAVIGATION) {
    return null;
  }

  return (
    <nav className={mobileNavigationClasses} data-testid={'mobile-navigation'}>
      <ul className={mobileNavigationListClasses} data-testid={'mobile-navigation-list'}>
        <MobileNavigationItem iconName={IconName.home} url="/">
          {t('navigation.dashboard')}
        </MobileNavigationItem>
        <MobileNavigationItem iconName={IconName.comment} url="/messages">
          {t('navigation.messages')}
        </MobileNavigationItem>
        <MobileNavigationItem iconName={IconName.newspaper} url="/news-and-announcements">
          {t('navigation.nanda.short')}
        </MobileNavigationItem>
      </ul>
    </nav>
  );
};
