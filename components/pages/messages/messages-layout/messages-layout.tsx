import { MessagesNavigation } from '../messages-navigation/messages-navigation';

import { Layout, LayoutProps } from '@layouts/layout/layout';

export const MessagesLayout = ({ heading = '', children, testId }: LayoutProps) => {
  return (
    <Layout heading={heading} testId={testId}>
      <MessagesNavigation className="-ml-4" />
      <section data-testid="messages-layout-content" className="flex flex-col items-baseline">
        {children}
      </section>
    </Layout>
  );
};
