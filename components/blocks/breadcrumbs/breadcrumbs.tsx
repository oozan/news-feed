import clsx from 'clsx';
import { useRouter } from 'next/router';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

import { useDocumentsBreadcrumbs } from './hooks/useDocumentsBreadcrumbs';
import { useUserBreadcrumbs } from './hooks/useUserBreadcrumbs';

import { Icon, IconName } from '@elements/icon/icon';
import { Link } from '@elements/link/link';

interface Breadcrumb {
  url: string;
  label: string;
}

interface BreadcrumbsProps {
  className?: string;
}

const useAllBreadcrumbs = (): Breadcrumb[] => {
  const documents = useDocumentsBreadcrumbs();
  const user = useUserBreadcrumbs();

  return useMemo(() => [...documents, ...user], [documents, user]);
};

export const Breadcrumbs = ({ className = '' }: BreadcrumbsProps) => {
  const { t } = useTranslation();
  const { pathname } = useRouter();

  const breadcrumbs = useAllBreadcrumbs();

  const activeBreadcrumbs = breadcrumbs
    .filter((breadcrumb) => pathname.startsWith(breadcrumb.url))
    .sort((a, b) => a.url.length - b.url.length);

  if (!activeBreadcrumbs.length) return null;

  return (
    <nav className={clsx('', { [className]: true })} aria-label={t('common.breadcrumb')} data-testid="breadcrumbs">
      <ol className="flex flex-wrap items-center gap-4">
        {activeBreadcrumbs.map(({ url, label }, index) => (
          <li key={url} className="inline-flex items-center gap-4" data-testid="breadcrumb">
            <Link
              url={url}
              className={clsx(
                'text-[1.125rem] text-port-gore/70 aria-[current]:font-bold aria-[current]:text-port-gore'
              )}
            >
              {label}
            </Link>
            {index !== activeBreadcrumbs.length - 1 && (
              <Icon icon={IconName.chevronRight} className="h-4 w-4 fill-port-gore/70" />
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};
