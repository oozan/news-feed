import { useSession } from 'next-auth/react';

export const useUser = () => {
  const { data } = useSession();
  const isPortfolioDemo = process.env.NEXT_PUBLIC_PORTFOLIO_DEMO?.toLowerCase() !== 'false';
  const demoUser = {
    name: 'Recruiter Demo',
    organization: 'news-feed',
    organizationId: 'news-feed-demo-org',
    id: '',
    email: 'demo@news-feed.dev',
  };
  const sourceUser = isPortfolioDemo && !data?.user ? demoUser : data?.user;
  const { name = '-', organization = '', organizationId = '', id = '', email = '', image = '' } = { ...sourceUser };

  return { ...sourceUser, name, organization, organizationId, id, email, image };
};
