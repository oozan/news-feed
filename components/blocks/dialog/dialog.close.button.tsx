import { useTranslation } from 'react-i18next';

import { Icon, IconName } from '@elements/icon/icon';

interface DialogCloseButtonProps {
  isDialogOpen?: boolean;
  setIsDialogOpen: (state: boolean) => void;
}

export const DialogCloseButton = ({ setIsDialogOpen, isDialogOpen }: DialogCloseButtonProps) => {
  const { t } = useTranslation();

  return (
    <button
      className="inline-flex h-11 w-11 items-center justify-center hover:opacity-50"
      onClick={() => setIsDialogOpen(!isDialogOpen)}
    >
      <span className="sr-only">{t('common.closeDialog')}</span>
      <Icon icon={IconName.plus} className="h-4 w-4 rotate-45 fill-sherpa-blue" />
    </button>
  );
};
