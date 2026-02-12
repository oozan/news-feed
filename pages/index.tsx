import { useTranslation } from 'react-i18next';

import { Heading } from '@elements/heading/heading';
import { useUser } from '@hooks/useUser';
import { Layout } from '@layouts/layout/layout';

export default function Home() {
  const { t } = useTranslation();

  const { name } = useUser();

  return (
    <Layout heading={t('dashboard.title')}>
      <Heading>{`${t('common.welcome')} ${name}`}</Heading>
    </Layout>
  );
}
