import clsx from 'clsx';
import { useCallback } from 'react';
import { useTranslation } from 'react-i18next';

import { OrganizationCompanySelectForm } from '../organization-company-select-form/organization-company-select-form';
import { OrganizationSearchForm } from '../organization-search-form/organization-search-form';

import { Loader } from '@blocks/loader/loader';
import { Heading } from '@elements/heading/heading';
import { useLazyCrmCompaniesControllerGetCompaniesQuery } from '@redux/api/generated/companyInformationPortalApi';

interface OrganizationFormProps {
  className?: string;
}

export const OrganizationCreateForm = ({ className = '' }: OrganizationFormProps) => {
  const { t } = useTranslation();
  const [getCompany, { currentData }] = useLazyCrmCompaniesControllerGetCompaniesQuery();

  const handleSearch = useCallback(
    (name: string) => {
      getCompany({ name, country: 'FI' }, true);
    },
    [getCompany]
  );

  return (
    <section className={clsx('grid max-h-[calc(100vh-80px-64px)] grid-rows-[auto,auto,1fr]', { [className]: true })}>
      <Heading style="h4" className="mb-4">
        {t('organization.organizationForm.createOrganization')}
      </Heading>
      <OrganizationSearchForm className="mb-8" onSubmit={handleSearch} />
      <Loader targetEndpoints={['crmCompaniesControllerGetCompanies']} />
      {currentData?.data?.length && <OrganizationCompanySelectForm companies={currentData.data} />}
    </section>
  );
};
