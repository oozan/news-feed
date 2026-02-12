import clsx from 'clsx';

import { HeaderActionsProfile } from './header.actions.profile';

interface HeaderActionsProps {
  className?: string;
}

export const HeaderActions = ({ className = '' }: HeaderActionsProps): JSX.Element => {
  const headerActionsClasses = clsx('inline-flex items-center', {
    [className]: true,
  });

  return (
    <section className={headerActionsClasses}>
      <HeaderActionsProfile />
    </section>
  );
};
