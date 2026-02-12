import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { Drawer } from '@blocks/drawer/drawer';
import { Button } from '@elements/button/button';
import { Link } from '@elements/link/link';
import { Layout } from '@layouts/layout/layout';
import { OrganizationCreateForm } from '@page-components/organization/organization-create-form/organization-create-form';

export default function Organization() {
  const { t } = useTranslation();

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleDrawerClose = () => {
    setIsSidebarOpen(false);
  };

  return (
    <>
      <Layout heading={t('organization.title')} hasContentWrapperBackground>
        <section className="inline-flex flex-col gap-4 p-4">
          <Button onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
            {t('organization.organizationForm.createOrganization')}
          </Button>
          <Link url={'/organization/news-feed-demo'}>Go to demo organisation</Link>
        </section>
      </Layout>
      <Drawer
        onClose={handleDrawerClose}
        isOpen={isSidebarOpen}
        noBackdrop
        id="createOrganizationDrawer"
        isFullWidthMobile
      >
        <OrganizationCreateForm />
      </Drawer>
    </>
  );
}
