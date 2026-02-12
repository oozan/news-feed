import clsx from 'clsx';
import { useTranslation } from 'react-i18next';

import { ActionPanel } from '@blocks/action-panel/action-panel';
import { Action } from '@blocks/action-panel/action-panel.item';
import { CheckboxStandalone } from '@elements/checkbox/checkbox.standalone';
import { PortalUserDto } from '@redux/api/generated/userManagementPortalApi';

interface EmployeeListRowProps extends PortalUserDto {
  actions: Action[];
}

export const EmployeeListRow = ({ userId, name, email, actions }: EmployeeListRowProps) => {
  const { t } = useTranslation();
  const tdClasses = clsx('text-left text-port-gore/70 lg:text-port-gore');

  return (
    <tr
      className={clsx(
        'relative grid bg-white py-2 px-4 max-lg:grid-cols-[1fr,auto]',
        'lg:grid-cols-[25px,1fr,1fr,25px] lg:items-center lg:gap-2 lg:py-2 lg:px-4 lg:odd:bg-magnolia',
        'focus-within:!bg-titan-white hover:!bg-titan-white'
      )}
      title="Employee"
    >
      <td className="max-lg:hidden">
        <CheckboxStandalone id={email} isLabelHidden label={name} />
      </td>
      <td className={clsx('truncate max-lg:text-[1.125rem] max-lg:font-bold max-lg:text-sherpa-blue', tdClasses)}>
        {name}
      </td>
      <td className={clsx('col-span-full truncate lg:col-auto', tdClasses)}>{email}</td>
      <td className={clsx('relative col-[2] row-[1] text-right lg:col-auto lg:row-auto', tdClasses)}>
        <ActionPanel id={userId} actions={actions}>
          {`${t('organization.employeeListing.actionsOfEmployee')}: ${name}`}
        </ActionPanel>
      </td>
    </tr>
  );
};
