import { useTranslation } from 'react-i18next';

import { MessagesCreateForm } from '../../components/pages/messages/messages-create-form/messages-create-form';

import { Heading } from '@elements/heading/heading';
import { MessagesLayout } from '@page-components/messages/messages-layout/messages-layout';

export default function MessagesCreate() {
  const { t } = useTranslation();

  return (
    <MessagesLayout heading={t('messages.title')}>
      <Heading className="mb-8">{t('messages.newMessage')}</Heading>
      <MessagesCreateForm />
    </MessagesLayout>
  );
}
