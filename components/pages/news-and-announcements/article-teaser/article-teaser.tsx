import clsx from 'clsx';
import { format } from 'date-fns';
import Image from 'next/image';
import { useTranslation } from 'react-i18next';

import { Heading } from '@elements/heading/heading';
import { Icon, IconName } from '@elements/icon/icon';
import { Link } from '@elements/link/link';
import { Paragraph } from '@elements/paragraph/paragraph';
import { ArticleDto } from '@redux/api/generated/nandaPortalApi';
import { truncateWithEllipses } from '@utils/truncateWithEllipses';

export const ArticleTeaser = ({ id, title, created_at, image_url, metadata, content }: ArticleDto) => {
  const { t } = useTranslation();

  const { type, tags } = metadata;
  const { summary } = content;
  const formattedDate = format(new Date(created_at), 'MMM d, yyyy H:mm aa');

  const articleTeaserClasses = clsx(
    'group relative grid gap-4 rounded-md border border-port-gore/10 bg-white p-4 transition-opacity lg:grid-cols-[1fr,3fr]',
    'hover:opacity-50',
    'focus-within:outline focus-within:outline-4 focus-within:outline-sherpa-blue/75'
  );

  return (
    <article className={articleTeaserClasses} data-testid="article-teaser">
      <section className="relative aspect-[72/31] h-full w-full lg:aspect-[237/155]">
        <Image src={image_url} alt="" fill className="object-cover" role={'presentation'} />
      </section>
      <section>
        <Heading className="mb-1 font-bold text-tundora" style="h4">
          <span className="inline-flex h-full items-center">
            <Icon icon={IconName.newspaper} className="mr-2 inline-block h-[18px] w-[18px] fill-sherpa-blue" />
          </span>
          {title}
        </Heading>
        <Paragraph className="text-tundora">{truncateWithEllipses(summary, 140)}</Paragraph>
        <div className="mt-2 text-[0.875rem] text-port-gore">
          <div className="mb-2 flex flex-wrap gap-x-4 gap-y-1">
            <span className="inline-flex items-center capitalize">
              <Icon icon={IconName.newspaper} className="mr-2 inline-block h-4 w-4 fill-sherpa-blue" />
              {type}
            </span>
            <span className="inline-flex items-center capitalize">
              <Icon icon={IconName.tag} className="mr-2 inline-block h-4 w-4 fill-sherpa-blue" />
              {tags.join(', ')}
            </span>
          </div>
          <div className="flex justify-between gap-x-4">
            <span className="truncate">{`${t('nanda.publishedOn')}: ${formattedDate}`}</span>
            <Link
              url={`/news-and-announcements/${id}`}
              className="shrink-0 text-[0.875rem] uppercase focus:outline-none"
              isAbsolute
            >
              {t('common.readMore')}...
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
};
