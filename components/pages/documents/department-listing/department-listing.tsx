import clsx from 'clsx';
import { useTranslation } from 'react-i18next';

import { Heading } from '@elements/heading/heading';
import { Icon, IconName } from '@elements/icon/icon';
import { Link } from '@elements/link/link';
import { DocumentDepartment } from '@fixtures/documentsFixture';

interface DepartmentListingProps {
  className?: string;
  departments: DocumentDepartment[];
}

export const DepartmentListing = ({ className = '', departments }: DepartmentListingProps) => {
  const { t } = useTranslation();

  return (
    <section className={clsx('', { [className]: true })}>
      <Heading className="mb-2 text-port-gore/70" style="h5">
        {t('documents.departments')}
      </Heading>
      <ul className={clsx('flex flex-wrap gap-4')}>
        {departments.map(({ name, id }) => (
          <li key={id}>
            <Link
              url={`/documents/department/${id}`}
              className={clsx(
                'inline-flex items-center gap-4 rounded border border-sherpa-blue py-2 pr-8 pl-4 text-sherpa-blue',
                'hover:border-sherpa-blue hover:ring-4 hover:ring-downy/25',
                'focus:border-sherpa-blue focus:outline-sherpa-blue focus:ring-4 focus:ring-downy/25'
              )}
            >
              <Icon icon={IconName.folder} className="h-6 w-6 fill-sherpa-blue" />
              {name}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};
