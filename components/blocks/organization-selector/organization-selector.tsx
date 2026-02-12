import { signIn } from 'next-auth/react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { OrganizationSelectorOption } from './organization-selector.option';

import { Dialog } from '@blocks/dialog/dialog';
import { DialogText } from '@blocks/dialog/dialog.text';
import { useUser } from '@hooks/useUser';
import { useUsersControllerGetOrganizationsForUserQuery } from '@redux/api/generated/userManagementPortalApi';

export const OrganizationSelector = () => {
  const { organization, id } = useUser();

  const { t } = useTranslation();
  const [modalIsOpen, setModalIsOpen] = useState(!organization);

  const { data } = useUsersControllerGetOrganizationsForUserQuery({ id });
  const organizations = data?.data;

  const handleClick = (organizationId: string) => {
    signIn('auth0', undefined, { prompt: 'none', ...{ organization: organizationId } });
    setModalIsOpen(false);
  };

  return (
    <Dialog isDialogOpen={modalIsOpen} setIsDialogOpen={setModalIsOpen} isNonCloseable>
      <DialogText label={t('organizationSelector.organizationSelector')}></DialogText>
      {organizations && (
        <div className="mt-4 flex flex-col gap-4" data-testid="organizationList">
          {organizations.map((company) => (
            <OrganizationSelectorOption {...company} key={company.auth0Id} onClick={handleClick} />
          ))}
        </div>
      )}
    </Dialog>
  );
};
