import Image from 'next/image';
import { useTranslation } from 'react-i18next';

import { Paragraph } from '@elements/paragraph/paragraph';
import { useUser } from '@hooks/useUser';
import { Layout } from '@layouts/layout/layout';
import { ProfileBlock } from '@page-components/user/profile-block/profile-block';
import { useUsersControllerGetUserQuery } from '@redux/api/generated/userManagementPortalApi';

export default function UserProfilePage() {
  const { image, organization, id, name: sessionName, email: sessionEmail } = useUser();
  const isPortfolioDemo = process.env.NEXT_PUBLIC_PORTFOLIO_DEMO?.toLowerCase() !== 'false';
  const { currentData } = useUsersControllerGetUserQuery({ id: id ?? '' }, { skip: !id || isPortfolioDemo });

  const { name, email } = { ...currentData?.data };
  const profileName = name ?? sessionName;
  const profileEmail = email ?? sessionEmail;

  const { t } = useTranslation();

  return (
    <Layout hasContentWrapperBackground heading={t('userProfile.userProfile')}>
      <section className="flex p-4">
        <span className="inline-flex h-16 w-16 flex-none overflow-hidden rounded-full bg-dove-gray">
          {image && <Image src={image} alt="profile image" width={128} height={128} />}
        </span>
        <section className="grow-0 px-4">
          <Paragraph className="col-span-2">{profileName ?? '-'}</Paragraph>
          <span className="flex">
            <Paragraph className="break-all text-left font-bold">{profileEmail ?? '-'}</Paragraph>
          </span>
        </section>
      </section>
      <ProfileBlock
        className="mt-8"
        heading={t('userProfile.personalInformation')}
        url="/user/profile/edit"
        urlLabel={t('userProfile.editPersonalInformation')}
        items={[
          { label: t('userProfile.fullName'), children: profileName ?? '-' },
          { label: t('common.email'), children: profileEmail ?? '-' },
          { label: t('userProfile.organization'), children: organization ?? '-' },
        ]}
      />
      <ProfileBlock
        className="mt-8"
        heading={t('userProfile.loginInformation')}
        items={[{ label: t('common.password'), children: '********' }]}
      />
    </Layout>
  );
}
