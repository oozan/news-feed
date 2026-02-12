import { signOut } from 'next-auth/react';
import Image from 'next/image';
import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { Drawer } from '@blocks/drawer/drawer';
import { PropertyTable } from '@blocks/property-table/property-table';
import { Heading } from '@elements/heading/heading';
import { Icon, IconName } from '@elements/icon/icon';
import { Link } from '@elements/link/link';
import { Paragraph } from '@elements/paragraph/paragraph';
import { useUser } from '@hooks/useUser';
import { useUsersControllerGetUserQuery } from '@redux/api/generated/userManagementPortalApi';

export const HeaderActionsProfile = (): JSX.Element => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { image, organization, id, name: sessionName, email: sessionEmail } = useUser();
  const { currentData } = useUsersControllerGetUserQuery({ id: id ?? '' }, { skip: !id });
  const isPortfolioDemo = process.env.NEXT_PUBLIC_PORTFOLIO_DEMO?.toLowerCase() !== 'false';

  const { name, email } = { ...currentData?.data };
  const profileName = name ?? sessionName;
  const profileEmail = email ?? sessionEmail;

  const actionButton = useRef(null);
  const { t } = useTranslation();

  return (
    <>
      <Paragraph className="px-2 text-[0.875rem]">{organization}</Paragraph>
      <button
        className="inline-flex h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-alto"
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        aria-expanded={isSidebarOpen}
        aria-controls={'userProfileDrawer'}
        ref={actionButton}
      >
        {image ? (
          <Image src={image} alt={t('userProfile.profileImage')} width={32} height={32} />
        ) : (
          <Icon icon={IconName.user} className="h-4 w-4" />
        )}
      </button>
      <Drawer
        onClose={() => setIsSidebarOpen(false)}
        isOpen={isSidebarOpen}
        noBackdrop
        allowedRefs={actionButton}
        id="userProfileDrawer"
      >
        <div className="grid">
          <section className="grid justify-center">
            <span className="mx-auto mb-6 inline-flex h-32 w-32 overflow-hidden rounded-full bg-dove-gray">
              {image && <Image src={image} alt={t('userProfile.profileImage')} width={128} height={128} />}
            </span>
            <Heading className="text-center font-bold text-sherpa-blue" style="h4">
              <span className="sr-only">{t('userProfile.profileOf')}</span>
              {profileName ?? '-'}
            </Heading>
          </section>
          <PropertyTable
            items={[
              { label: t('userProfile.organization'), children: organization ?? '-' },
              { label: t('common.email'), children: profileEmail ?? '-' },
            ]}
          />
          <section className="mt-4 flex justify-center gap-8 text-[length:var(--font-size-heading-4)] font-bold text-downy underline">
            <Link url="/user/profile">{t('userProfile.myAccount')}</Link>
            {!isPortfolioDemo && (
              <button onClick={() => signOut()} className="underline">
                {t('common.signOut')}
              </button>
            )}
          </section>
        </div>
      </Drawer>
    </>
  );
};
