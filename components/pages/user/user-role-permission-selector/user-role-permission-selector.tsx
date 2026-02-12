import clsx from 'clsx';
import { useTranslation } from 'react-i18next';

import { Accordion } from '@blocks/accordion/accordion';
import { Checkbox } from '@elements/checkbox/checkbox';
import { PortalRoleResponseDto } from '@redux/api/generated/userManagementPortalApi';

interface UserRolePermissionSelectorProps extends PortalRoleResponseDto {
  className?: string;
  selectedAdminRole?: string;
}

export const UserRolePermissionSelector = ({
  className = '',
  portalFunction,
  scopes,
  allPermissions,
  selectedAdminRole,
}: UserRolePermissionSelectorProps) => {
  const { t } = useTranslation();

  return (
    <Accordion
      label={portalFunction}
      id={portalFunction}
      variant={portalFunction.startsWith('ACCOUNTOR') ? 'blue' : 'green'}
      className={className}
    >
      <table className={clsx('mt-0.5 w-full text-left')}>
        <thead>
          <tr className="bg-gallery">
            <th className="sr-only">{t('userProfile.permissionScopes')}</th>
            {allPermissions.map((label) => (
              <th key={label} className="py-1 text-center capitalize">
                <span className="sr-only">{t('userProfile.permission')}</span>
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {scopes.map((name) => (
            <tr key={name} className="odd:bg-wild-sand even:bg-gallery">
              <td className="py-1 pl-4">{name}</td>
              {allPermissions.map((permission) => {
                const parsedRole = `${portalFunction}:${name}:${permission}`;

                return (
                  <td key={parsedRole} className="py-1 text-center">
                    <Checkbox
                      id={parsedRole}
                      name="currentPermissions"
                      value={parsedRole}
                      label={`Checkbox for ${permission} permission`}
                      isLabelHidden
                      isDisabled={!!selectedAdminRole && selectedAdminRole !== parsedRole}
                    />
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </Accordion>
  );
};
