import { Loader } from '@blocks/loader/loader';
import { useUser } from '@hooks/useUser';
import { EmployeeList } from '@page-components/organization/employee-listing/employee-list';
import { useOrganizationsControllerGetOrganizationUsersQuery } from '@redux/api/generated/userManagementPortalApi';

export const EmployeeListing = () => {
  const currentUser = useUser();
  const { currentData, isLoading } = useOrganizationsControllerGetOrganizationUsersQuery({
    id: currentUser.organizationId,
  });

  const employees =
    currentData &&
    currentData.data &&
    [...currentData.data].sort((a, b) => (a.name.toUpperCase() > b.name.toUpperCase() ? 1 : -1));
  return (
    <>
      {!!employees?.length && <EmployeeList employees={employees} />}
      <Loader isLoading={isLoading} />
    </>
  );
};
