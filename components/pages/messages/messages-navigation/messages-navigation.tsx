import { TabLinks } from '@blocks/tab-links/tab-links';

const slugs = [
  { title: 'Inbox', url: '/messages' },
  { title: 'Drafts', url: '/messages/drafts' },
  { title: 'Sent', url: '/messages/sent' },
];

interface MessagesNavigationProps {
  className?: string;
}

export const MessagesNavigation = ({ className = '' }: MessagesNavigationProps) => {
  return <TabLinks tabLinks={slugs} className={className} testId={'messages-navigation'} />;
};
