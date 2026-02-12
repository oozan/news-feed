import clsx from 'clsx';
import { t } from 'i18next';

import { Heading } from '@elements/heading/heading';
import { Icon, IconName } from '@elements/icon/icon';
import { Link } from '@elements/link/link';
import { Paragraph } from '@elements/paragraph/paragraph';

interface ProfileBlockHeaderProps {
  className?: string;
  heading: string;
  subheading?: string;
  url?: string;
  urlLabel?: string;
}

export const ProfileBlockHeader = ({ className = '', heading, subheading, url, urlLabel }: ProfileBlockHeaderProps) => {
  return (
    <div className={clsx('flex items-center justify-between gap-4 bg-black-squeeze p-4', { [className]: true })}>
      <div className="truncate">
        <Heading style="h5" className="truncate text-port-gore/70">
          {heading}
        </Heading>
        {subheading && <Paragraph className="truncate text-[0.875rem] text-port-gore/70">{subheading}</Paragraph>}
      </div>
      {url && (
        <Link url={url} className="inline-flex h-8 w-8 items-center justify-center">
          <span className="sr-only">{urlLabel ?? t('common.edit')}</span>
          <Icon icon={IconName.edit} className="h-4 w-4 fill-port-gore" />
        </Link>
      )}
    </div>
  );
};
