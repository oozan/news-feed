// import { useTicketsControllerGetTicketsQuery } from '@redux/api/generated/messagesPortalApi';
import { useTranslation } from 'react-i18next';

import { Button } from '@elements/button/button';
import { Heading } from '@elements/heading/heading';
import { IconName } from '@elements/icon/icon';
import { messagesFixture as messages } from '@fixtures/messagesFixture';
import { MessagesLayout } from '@page-components/messages/messages-layout/messages-layout';
import { Message, MessagesList } from '@page-components/messages/messages-list/messages-list';
// import { useTicketsControllerGetTicketsQuery } from '@redux/api/generated/messagesPortalApi';

export default function Messages() {
  // const { data: messages } = useTicketsControllerGetTicketsQuery();
  const { t } = useTranslation();

  return (
    <MessagesLayout heading={t('messages.title')}>
      <Button
        url="/messages/create"
        className="max-lg:fixed max-lg:bottom-[80px] max-lg:right-4 lg:ml-auto lg:mb-4"
        icon={IconName.plus}
      >
        {t('messages.newMessage')}
      </Button>
      <Heading className="mb-4">{t('messages.inbox')}</Heading>
      {messages && <MessagesList data={messages as Message[]} />}
    </MessagesLayout>
  );
}
