import clsx from 'clsx';
import { useTranslation } from 'react-i18next';

import { Heading } from '@elements/heading/heading';
import { UserRolePermissionSelector } from '@page-components/user/user-role-permission-selector/user-role-permission-selector';
import { PortalRoleResponseDto } from '@redux/api/generated/userManagementPortalApi';

interface UserPermissionsBlockProps {
  className?: string;
  permissions: PortalRoleResponseDto[];
  isHeadingVisible?: boolean;
  selectedAdminRole?: string;
}

export const UserPermissionsBlock = ({
  className = '',
  permissions,
  isHeadingVisible,
  selectedAdminRole,
}: UserPermissionsBlockProps) => {
  const { t } = useTranslation();

  return (
    <section className={clsx('', { [className]: true })}>
      <Heading style="h4" className={clsx('mb-4', { ['sr-only']: !isHeadingVisible })}>
        {t('userProfile.userPermissions')}
      </Heading>
      <ul className="space-y-2">
        {permissions.map((item) => (
          <li key={item.portalFunction}>
            <UserRolePermissionSelector {...item} selectedAdminRole={selectedAdminRole} />
          </li>
        ))}
      </ul>
    </section>
  );
};
