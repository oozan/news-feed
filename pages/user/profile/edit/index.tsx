import { useRouter } from 'next/router';
import { useCallback, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';

import { Breadcrumbs } from '@blocks/breadcrumbs/breadcrumbs';
import { Loader } from '@blocks/loader/loader';
import { ToastMessageTypes } from '@blocks/toast/toast';
import { Button } from '@elements/button/button';
import { Form } from '@elements/form/form';
import { Input } from '@elements/input/input';
import { useUser } from '@hooks/useUser';
import { Layout } from '@layouts/layout/layout';
import { ProfileBlockHeader } from '@page-components/user/profile-block/profile-block.header';
import {
  UpdatePortalUserDto,
  useUsersControllerGetUserQuery,
  useUsersControllerPatchUserMutation,
} from '@redux/api/generated/userManagementPortalApi';
import { addToastMessage } from '@redux/reducer/notifications.reducer';
import { useAppSelector } from '@redux/store';

interface UserEditFormFields {
  givenName: string;
  familyName: string;
  email: string;
  organization: string;
}

export default function UserProfilePageEdit() {
  const router = useRouter();
  const { t } = useTranslation();
  const { organization, id, email } = useUser();
  const isPortfolioDemo = process.env.NEXT_PUBLIC_PORTFOLIO_DEMO?.toLowerCase() !== 'false';
  const { currentData: userData, isLoading } = useUsersControllerGetUserQuery({ id }, { skip: !id || isPortfolioDemo });
  const [hasPermissionToEdit, setHasPermissionToEdit] = useState(isPortfolioDemo);
  const dispatch = useDispatch();
  const language = useAppSelector((state) => state.app.language);

  const { familyName, givenName, identities } = { ...userData?.data };

  const methods = useForm<UserEditFormFields>({
    defaultValues: {
      givenName: isPortfolioDemo ? 'Recruiter' : undefined,
      familyName: isPortfolioDemo ? 'Demo' : undefined,
      organization,
      email: email ?? undefined,
    },
  });

  const { reset } = methods;

  const [updateUserData] = useUsersControllerPatchUserMutation();

  const handleSubmit = useCallback(
    async (data: UserEditFormFields) => {
      if (isPortfolioDemo) {
        router.push('/user/profile');
        return;
      }

      const { familyName: familyNameRaw, givenName: givenNameRaw } = data;

      const uploadProcessPayload: UpdatePortalUserDto = {
        name: `${givenNameRaw} ${familyNameRaw}`,
        givenName: givenNameRaw,
        familyName: familyNameRaw,
        language,
      };

      await updateUserData({
        id,
        updatePortalUserDto: uploadProcessPayload,
      }).unwrap();

      router.push('/user/profile');
    },
    [id, isPortfolioDemo, language, router, updateUserData]
  );

  useEffect(() => {
    if (isPortfolioDemo) return;

    if (!identities) return;

    const provider = (identities[0] as unknown as { provider: string }).provider;
    setHasPermissionToEdit(provider === 'auth0');

    if (hasPermissionToEdit) return;

    dispatch(
      addToastMessage({
        type: ToastMessageTypes.WARNING,
        message: t('userProfile.providerNotSupported'),
      })
    );
  }, [dispatch, hasPermissionToEdit, identities, isPortfolioDemo, t]);

  useEffect(() => {
    if (!email || !givenName || !familyName || !organization) return;

    reset({ email, familyName, givenName, organization });
  }, [email, familyName, givenName, organization, reset]);

  return (
    <Layout hasContentWrapperBackground heading={t('userProfile.editPersonalInformation')}>
      <section className="relative">
        <Loader hasOverlay isLoading={isLoading} targetEndpoints={['usersControllerGetUser']} />
        <div className="p-4">
          <Breadcrumbs />
        </div>
        <section className="mt-8 pb-8">
          <ProfileBlockHeader heading={t('userProfile.personalInformation')} className="mb-8" />
          <Form methods={methods} onSubmit={handleSubmit}>
            <section className="grid  gap-4 px-4">
              <Input id="givenName" isInline isReadonly={!hasPermissionToEdit} isRequired>
                {t('userProfile.givenName')}
              </Input>
              <Input id="familyName" isInline isReadonly={!hasPermissionToEdit} isRequired>
                {t('userProfile.familyName')}
              </Input>
              <Input id="email" isInline isReadonly>
                {t('common.email')}
              </Input>
              <Input id="organization" isInline isReadonly>
                {t('userProfile.organization')}
              </Input>
            </section>
            <section className="mt-8 flex flex-wrap gap-4 px-4 lg:justify-end">
              <Button className="max-lg:w-full lg:order-2" type="submit" isDisabled={!hasPermissionToEdit}>
                {t('userProfile.saveChanges')}
              </Button>
              <Button variant="secondary" className="max-lg:w-full" url="/user/profile">
                {t('common.cancel')}
              </Button>
            </section>
          </Form>
        </section>
      </section>
    </Layout>
  );
}
