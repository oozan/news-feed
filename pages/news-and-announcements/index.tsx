import clsx from 'clsx';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

// import { Tab, Tabs } from '@blocks/tabs/tabs';
import { DataHandler } from '@blocks/data-handler/data-handler';
import { Button } from '@elements/button/button';
import { Form } from '@elements/form/form';
import { Input } from '@elements/input/input';
import { Layout } from '@layouts/layout/layout';
import { ArticleTeaser } from '@page-components/news-and-announcements/article-teaser/article-teaser';
import { useNandaGetAllQuery } from '@redux/api/generated/nandaPortalApi';
import { inputLabelStyles } from '@styles/common-styles';

// const slugs: Tab[] = [
//   { url: '/news-and-announcements', title: 'All' },
//   { url: '/news-and-announcements/news', title: 'News' },
//   { url: '/news-and-announcements/announcements', title: 'Announcements' },
// ];

export default function NewsAndAnnouncements() {
  const methods = useForm();
  const { t } = useTranslation();

  const data = useNandaGetAllQuery({});
  const { data: articles } = data;

  return (
    <Layout heading="News Feed">
      {/* <Tabs tabs={slugs} className="-ml-4 mb-4" /> */}
      <Form
        methods={methods}
        onSubmit={() => {}}
        className="mb-8 grid gap-6 lg:grid lg:grid-cols-[6fr,1fr] lg:items-end"
      >
        <section className="grid gap-2 lg:grid-cols-2 lg:gap-4">
          <Input id="naKeyword" placeholder={t('nanda.form.searchKeyword')}>
            {t('nanda.form.keyword')}
          </Input>
          <section className="grid grid-cols-2 gap-x-4">
            <p className={clsx('col-span-full', inputLabelStyles())}>{t('nanda.form.period')}</p>
            <Input id="naFromDate" type="date" isLabelHidden>
              {t('nanda.form.fromDate')}
            </Input>
            <Input id="naToDate" type="date" isLabelHidden>
              {t('nanda.form.toDate')}
            </Input>
          </section>
        </section>
        <Button type="submit">{t('nanda.form.search')}</Button>
      </Form>
      <DataHandler {...data}>
        <ul className="space-y-4 lg:space-y-3">
          {articles?.map((article) => {
            return (
              <li key={article.id}>
                <ArticleTeaser {...article} />
              </li>
            );
          })}
        </ul>
      </DataHandler>
    </Layout>
  );
}
