import clsx from 'clsx';
import { useTranslation } from 'react-i18next';

import { ProfileBlockHeader } from './profile-block.header';

import { PropertyTable } from '@blocks/property-table/property-table';
import { PropertyItem } from '@blocks/property-table/property-table.item';
import { Button } from '@elements/button/button';

type ProfileBlockProps = {
  heading: string;
  subheading?: string;
  className?: string;
  items: PropertyItem[];
  url?: string;
  urlLabel?: string;
};

const isOnlyAsteriskString = (string: string) => {
  const onlyAsterisks = new RegExp(/^\*+$/);
  return onlyAsterisks.test(string);
};

export const ProfileBlock = ({ heading, subheading, className, items, url, urlLabel }: ProfileBlockProps) => {
  const { t } = useTranslation();

  const parsedItems = items.map(({ label, children }) => {
    if (typeof children === 'string' && isOnlyAsteriskString(children)) {
      return {
        label,
        children: (
          <div className="flex items-baseline gap-2 max-lg:flex-col lg:gap-16">
            <span>{children}</span>
            <Button variant="secondary">{t('userProfile.changePassword')}</Button>
          </div>
        ),
      };
    }

    return { label, children };
  });

  return (
    <section className={clsx(className)}>
      <ProfileBlockHeader heading={heading} subheading={subheading} url={url} urlLabel={urlLabel} />
      <PropertyTable items={parsedItems} />
    </section>
  );
};
