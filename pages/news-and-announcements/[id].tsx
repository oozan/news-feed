import { format } from 'date-fns';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { useTranslation } from 'react-i18next';

import { BackLink } from '@blocks/back-link/back-link';
import { DataHandler } from '@blocks/data-handler/data-handler';
import { Heading } from '@elements/heading/heading';
import { Icon, IconName } from '@elements/icon/icon';
import { Layout } from '@layouts/layout/layout';
import { useNandaFindByIdQuery } from '@redux/api/generated/nandaPortalApi';

export default function NewsAndAnnouncementsDetailPage() {
  const { t } = useTranslation();
  const router = useRouter();
  const id = router.query.id as string;

  const data = useNandaFindByIdQuery({ id });
  const article = { ...data.data };

  const { content, image_url: imageUrl, metadata, title, created_at: createdAt } = { ...article[0] };
  const { type, tags } = { ...metadata };
  const formattedDate = format(new Date(createdAt ?? new Date()), 'MMM d, yyyy H:mm aa');

  return (
    <Layout>
      <article>
        <DataHandler {...data}>
          <>
            <BackLink url="/news-and-announcements" className="mb-4">
              {t('nanda.backToNews')}
            </BackLink>
            <section className="relative mb-6 aspect-[4/3] w-full lg:aspect-[576/155]">
              <Image src={imageUrl ?? ''} alt="" fill className="object-cover" role={'presentation'} />
            </section>
            <Heading variant="h1">
              <span className="inline-flex h-full items-center">
                <Icon icon={IconName.newspaper} className="mr-4 inline-block h-6 w-6" />
              </span>
              {title}
            </Heading>
            <section className="mt-4 grid">
              <span className="">By news-feed editorial</span>
              <span className="">{`${t('nanda.publishedOn')}: ${formattedDate}`}</span>
              <div className="mt-2 text-[0.875rem] text-port-gore">
                <div className="mb-2 flex flex-wrap gap-x-4 gap-y-1">
                  <span className="inline-flex items-center capitalize">
                    <Icon icon={IconName.newspaper} className="mr-2 inline-block h-4 w-4" />
                    {type}
                  </span>
                  <span className="inline-flex items-center capitalize">
                    <Icon icon={IconName.tag} className="mr-2 inline-block h-4 w-4" />
                    {tags?.join(', ')}
                  </span>
                </div>
              </div>
            </section>
            <section
              className="prose mt-8 max-w-3xl"
              dangerouslySetInnerHTML={{ __html: content?.body ?? '' }}
            ></section>
          </>
        </DataHandler>
      </article>
    </Layout>
  );
}
