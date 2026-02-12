import { FetchBaseQueryError } from '@reduxjs/toolkit/dist/query';
import { useCallback, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';

import { Loader } from '@blocks/loader/loader';
import { Toast, ToastMessageTypes } from '@blocks/toast/toast';
import { Button } from '@elements/button/button';
import { Form } from '@elements/form/form';
import { Input } from '@elements/input/input';
import {
  CreatePortalUserDto,
  useUsersControllerCreateUserMutation,
  useUsersControllerGetUserQuery,
  useUsersControllerPatchUserMutation,
} from '@redux/api/generated/userManagementPortalApi';
import { setSelectedEmployee } from '@redux/reducer/userManagement.reducer';
import { useAppSelector } from '@redux/store';

interface EmployeeFormFields {
  givenName: string;
  familyName: string;
  email: string;
}

interface EmployeeFormProps {
  className?: string;
  onCancel: () => void | Promise<void>;
}

export const EmployeeDetailsForm = ({ className = '', onCancel }: EmployeeFormProps) => {
  const { t } = useTranslation();
  const { selectedEmployeeId } = useAppSelector((state) => state.userManagement);
  const language = useAppSelector((state) => state.app.language);
  const dispatch = useDispatch();

  const [createUser, { isLoading: isCreating }] = useUsersControllerCreateUserMutation();
  const [updateUser, { isLoading: isUpdating }] = useUsersControllerPatchUserMutation();
  const [errorMessage, setErrorMessage] = useState('');

  const {
    currentData,
    isLoading: isLoadingUser,
    isError,
  } = useUsersControllerGetUserQuery({ id: selectedEmployeeId ?? '' }, { skip: !selectedEmployeeId });

  const isLoading = isCreating || isUpdating || isLoadingUser;

  const methods = useForm<EmployeeFormFields>();
  const { reset } = methods;

  useEffect(() => {
    if (isError) {
      reset({}, { keepValues: false });
    }
  }, [isError, reset]);

  useEffect(() => {
    if (!currentData?.data) return;

    reset(currentData?.data);
  }, [currentData, currentData?.data, reset]);

  const handleSubmit = useCallback(
    async (data: EmployeeFormFields) => {
      const { familyName, givenName } = data;

      const userPayload: CreatePortalUserDto = {
        ...data,
        name: `${givenName} ${familyName}`,
        language,
      };

      try {
        if (selectedEmployeeId) {
          await updateUser({
            id: selectedEmployeeId,
            updatePortalUserDto: userPayload,
          }).unwrap();
        } else {
          const { data: userResponse } = await createUser({ createPortalUserDto: userPayload }).unwrap();

          if (!userResponse) throw new Error('Failed to create user');

          const { userId } = userResponse;

          dispatch(setSelectedEmployee(userId));
        }
      } catch (e) {
        const error = e as FetchBaseQueryError;

        if (error.status === 409) {
          setErrorMessage(`${t('common.errors.userExists')}`);
        } else {
          setErrorMessage(`${t('common.errors.somethingWentWrong')}`);
        }
      }
    },
    [createUser, dispatch, language, selectedEmployeeId, updateUser, t]
  );

  return (
    <>
      {!!errorMessage.length && <Toast type={ToastMessageTypes.ERROR} message={errorMessage} className="mb-8" />}
      <Form methods={methods} onSubmit={handleSubmit} className={`grid w-full gap-4 ${className}`}>
        <Input id="givenName" isInline isRequired isDisabled={isLoading || isError}>
          {t('userProfile.givenName')}
        </Input>
        <Input id="familyName" isInline isRequired isDisabled={isLoading || isError}>
          {t('userProfile.familyName')}
        </Input>
        <Input id="email" isInline isRequired isDisabled={isLoading || isError}>
          {t('common.email')}
        </Input>
        <div className="mt-12 flex items-center justify-end gap-4">
          {isLoading && <Loader.Icon className="!h-8 !w-8" />}
          <Button type="submit" isDisabled={isLoading || isError}>
            {selectedEmployeeId
              ? t('organization.employeeForm.updateEmployee')
              : t('organization.employeeForm.addEmployee')}
          </Button>
          <Button variant="secondary" onClick={onCancel} isDisabled={isLoading}>
            {t('organization.employeeForm.cancel')}
          </Button>
        </div>
      </Form>
    </>
  );
};
