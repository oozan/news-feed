import { ArticleDto } from '@redux/api/generated/nandaPortalApi';

const now = new Date();

const daysAgoIso = (daysAgo: number) => {
  const date = new Date(now);
  date.setDate(now.getDate() - daysAgo);
  return date.toISOString();
};

export const newsFixture: ArticleDto[] = [
  {
    id: '1',
    title: 'Product Update: Saved News Filters',
    created_at: daysAgoIso(1),
    image_url: 'https://picsum.photos/960/540?random=11',
    metadata: {
      language: 'en',
      type: 'news',
      country: 'global',
      department: 'product',
      tags: ['product', 'ux'],
    },
    content: {
      summary: 'You can now save filter presets and reopen your preferred feed view in one click.',
      body: '<p>news-feed now supports reusable filters so teams can track stories faster.</p>',
    },
    flags: {
      id: '1',
      seen: false,
      important: true,
    },
  },
  {
    id: '2',
    title: 'Engineering Notes: Faster Article Rendering',
    created_at: daysAgoIso(3),
    image_url: 'https://picsum.photos/960/540?random=12',
    metadata: {
      language: 'en',
      type: 'announcement',
      country: 'global',
      department: 'engineering',
      tags: ['performance', 'frontend'],
    },
    content: {
      summary: 'Initial page rendering time was reduced by introducing cached summaries.',
      body: '<p>The new rendering pipeline improves perceived speed on both desktop and mobile.</p>',
    },
    flags: {
      id: '2',
      seen: false,
      important: false,
    },
  },
  {
    id: '3',
    title: 'Recruiter Demo Pack Published',
    created_at: daysAgoIso(6),
    image_url: 'https://picsum.photos/960/540?random=13',
    metadata: {
      language: 'en',
      type: 'news',
      country: 'global',
      department: 'operations',
      tags: ['portfolio', 'release'],
    },
    content: {
      summary: 'The public demo now includes seeded content and safe defaults for quick review.',
      body: '<p>This portfolio build is configured to run without private infrastructure access.</p>',
    },
    flags: {
      id: '3',
      seen: true,
      important: false,
    },
  },
];
