import { FetchBaseQueryError } from '@reduxjs/toolkit/dist/query';
import clsx from 'clsx';
import { useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { OrganizationCompanySelectFormItem } from './organization-company-select-form.item';

import { Button } from '@elements/button/button';
import { Form } from '@elements/form/form';
import { AccountorCompanyDto } from '@redux/api/generated/companyInformationPortalApi';
import { useOrganizationsControllerCreateOrganizationMutation } from '@redux/api/generated/userManagementPortalApi';

interface OrganizationCompanySelectFormProps {
  className?: string;
  companies: AccountorCompanyDto[];
}

interface OrganizationCompanySelectFormFields {
  company: string;
}

export const OrganizationCompanySelectForm = ({ className = '', companies }: OrganizationCompanySelectFormProps) => {
  const { t } = useTranslation();
  const methods = useForm<OrganizationCompanySelectFormFields>();
  const [createCompany] = useOrganizationsControllerCreateOrganizationMutation();

  const { watch } = methods;

  const handleSubmit = useCallback(
    async ({ company }: OrganizationCompanySelectFormFields) => {
      const companyPayload = companies.find(({ businessId }) => company === businessId);

      try {
        if (!companyPayload) throw new Error('No company payload found!');

        await createCompany({ createPortalOrganizationDto: companyPayload }).unwrap();
      } catch (e) {
        const error = e as FetchBaseQueryError;

        console.log(error);
      }
    },
    [companies, createCompany]
  );

  return (
    <Form
      methods={methods}
      onSubmit={handleSubmit}
      className={clsx('grid grid-rows-[1fr,auto] gap-4 overflow-hidden', { [className]: true })}
    >
      <section className="space-y-2 overflow-y-scroll">
        {companies.map((company) => (
          <OrganizationCompanySelectFormItem key={company.businessId} {...company} fieldName="company" />
        ))}
      </section>
      <Button type="submit" className="w-fit" isDisabled={!watch('company')}>
        {t('common.create')}
      </Button>
    </Form>
  );
};
