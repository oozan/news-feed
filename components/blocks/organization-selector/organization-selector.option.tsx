import { useTranslation } from 'react-i18next';

import { Button } from '@elements/button/button';
import { Heading } from '@elements/heading/heading';
import { Paragraph } from '@elements/paragraph/paragraph';
import { PortalOrganizationDto } from '@redux/api/generated/userManagementPortalApi';

interface OrganizationSelectorOptionProps extends PortalOrganizationDto {
  onClick: (value: string) => void;
}

export const OrganizationSelectorOption = ({ auth0Id, name, onClick = () => {} }: OrganizationSelectorOptionProps) => {
  const { t } = useTranslation();
  const handleClick = () => {
    onClick(auth0Id);
  };

  return (
    <div className="flex items-center justify-between gap-4 rounded border border-downy py-4 pr-8 pl-4 text-sherpa-blue max-sm:flex-col max-sm:items-baseline">
      <div>
        <Heading variant="h4">{name}</Heading>
        <Paragraph>
          {t('organizationSelector.organizationId')}: <span className="font-bold">{auth0Id}</span>
        </Paragraph>
      </div>
      <Button onClick={handleClick} variant="secondary">
        {t('organizationSelector.goToOrganization')}
      </Button>
    </div>
  );
};
