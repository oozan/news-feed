import clsx from 'clsx';
import { useTranslation } from 'react-i18next';

import { Icon, IconName } from '@elements/icon/icon';
import { Link } from '@elements/link/link';

interface BackLinkProps {
  children?: string;
  className?: string;
  url: string;
}

export const BackLink = ({ children, className = '', url }: BackLinkProps): JSX.Element => {
  const { t } = useTranslation();

  const backLinkClasses = clsx('inline-flex items-center gap-4 underline lg:font-bold', {
    [className]: true,
  });

  return (
    <Link url={url} className={backLinkClasses} testId={'back-link'}>
      <Icon icon={IconName.arrowLeft} className="h-4 w-4" />
      {children ?? t('common.back')}
    </Link>
  );
};
