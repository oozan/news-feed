import clsx from 'clsx';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { Button } from '@elements/button/button';
import { Form } from '@elements/form/form';
import { Input } from '@elements/input/input';

interface OrganizationSearchFormProps {
  className?: string;
  onSubmit: (companyName: string) => void;
}

interface OrganizationSearchFormFields {
  companyName: string;
}

export const OrganizationSearchForm = ({ className = '', onSubmit }: OrganizationSearchFormProps) => {
  const { t } = useTranslation();
  const methods = useForm<OrganizationSearchFormFields>();

  const { watch } = methods;

  const handleSubmit = ({ companyName }: OrganizationSearchFormFields) => {
    onSubmit(companyName);
  };

  return (
    <Form methods={methods} onSubmit={handleSubmit} className={clsx('space-y-4', { [className]: true })}>
      <Input id="companyName" isRequired>
        {t('organization.organizationForm.companyName')}
      </Input>
      <Button type="submit" isDisabled={!watch('companyName')}>
        {t('organization.organizationForm.search')}
      </Button>
    </Form>
  );
};
