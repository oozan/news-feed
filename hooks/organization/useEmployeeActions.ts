import { useCallback } from 'react';
import { useTranslation } from 'react-i18next';

import { Action } from '@blocks/action-panel/action-panel.item';

export const useEmployeeActions = (editEmployee: (id: string) => void) => {
  const { t } = useTranslation();

  return useCallback(
    ({ id }: { id: string }): Action[] => {
      return [
        {
          children: t('organization.employeeListing.edit'),
          onClick: () => editEmployee(id),
          isDisabled: false,
        },
      ];
    },
    [t, editEmployee]
  );
};
