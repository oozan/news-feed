import clsx from 'clsx';
import { useTranslation } from 'react-i18next';

interface StatusBadgeProps {
  isNew: boolean;
}

export const StatusBadge = ({ isNew }: StatusBadgeProps) => {
  const { t } = useTranslation();

  return (
    <span
      className={clsx('inline-flex items-center justify-center rounded-full py-1 px-4', {
        ['bg-cold-turkey text-port-gore']: isNew,
        ['bg-mystic text-port-gore']: !isNew,
      })}
      data-testid="status-badge"
    >
      {!isNew ? t('documents.status.updated') : t('documents.status.new')}
    </span>
  );
};
