import { useCallback, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { UserPermissionsBlock } from '../user-permissions-block/user-permissions-block';

import { Loader } from '@blocks/loader/loader';
import { Button } from '@elements/button/button';
import { Form } from '@elements/form/form';
import {
  useUsersControllerGetUserCurrentRolesQuery,
  useUsersControllerSetUserRolesMutation,
} from '@redux/api/generated/userManagementPortalApi';
import { useAppSelector } from '@redux/store';

interface EmployeePermissionsFormProps {
  className?: string;
  onCancel: () => void | Promise<void>;
}

interface EmployeePermissionsFormFields {
  currentPermissions: string[];
}

export const EmployeePermissionsForm = ({ className = '', onCancel }: EmployeePermissionsFormProps) => {
  const { t } = useTranslation();
  const { selectedEmployeeId } = useAppSelector((state) => state.userManagement);
  const { currentData, isLoading } = useUsersControllerGetUserCurrentRolesQuery(
    { id: selectedEmployeeId ?? '' },
    { skip: !selectedEmployeeId }
  );
  const [setUserRolePermissions] = useUsersControllerSetUserRolesMutation();

  const methods = useForm<EmployeePermissionsFormFields>();
  const { reset, watch, setValue } = methods;

  const selectedPermissions = watch('currentPermissions');
  const selectedAdminRole = selectedPermissions?.find((item) => item.toUpperCase().endsWith('ADMIN'));

  useEffect(() => {
    if (!selectedAdminRole) return;

    setValue('currentPermissions', [selectedAdminRole]);
  }, [selectedAdminRole, setValue]);

  useEffect(() => {
    if (!currentData?.data) return;

    reset({ currentPermissions: currentData.data.map(({ currentPermissions }) => currentPermissions).flat() });
  }, [currentData?.data, reset]);

  useEffect(() => {
    if (!currentData?.data) return;

    reset({ currentPermissions: currentData.data.map(({ currentPermissions }) => currentPermissions).flat() });
  }, [currentData?.data, reset]);

  const handleSubmit = useCallback(
    async (values: EmployeePermissionsFormFields) => {
      try {
        if (!selectedEmployeeId) throw new Error('Missing id');

        await setUserRolePermissions({ id: selectedEmployeeId, portalSetRolesDto: values }).unwrap();
      } catch (error) {
        console.error(error);
      }
    },
    [selectedEmployeeId, setUserRolePermissions]
  );

  return (
    <>
      <Form
        methods={methods}
        onSubmit={handleSubmit}
        className={`grid w-full gap-4 ${className}`}
        testId="employeePermissionForm"
      >
        {currentData?.data && (
          <UserPermissionsBlock permissions={currentData.data} selectedAdminRole={selectedAdminRole} />
        )}
        <div className="mt-12 flex justify-end gap-4">
          <Button type="submit">{t('organization.setPermissions')}</Button>
          <Button variant="secondary" onClick={onCancel}>
            {t('organization.employeeForm.cancel')}
          </Button>
        </div>
      </Form>
      <Loader isLoading={isLoading} />
    </>
  );
};
