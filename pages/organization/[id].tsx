import { useRouter } from 'next/router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';

import { Drawer } from '@blocks/drawer/drawer';
import { Tab, Tabs } from '@blocks/tabs/tabs';
import { Button } from '@elements/button/button';
import { Layout } from '@layouts/layout/layout';
import { EmployeeListing } from '@page-components/organization/employee-listing/employee-listing';
import { EmployeeDetailsForm } from '@page-components/user/employee-details-form/employee-details-form';
import { EmployeePermissionsForm } from '@page-components/user/employee-permissions-form/employee-permissions-form';
import { clearSelectedEmployee } from '@redux/reducer/userManagement.reducer';
import { useAppSelector } from '@redux/store';

export default function OrganizationDetailPage() {
  const router = useRouter();
  const organizationId = router.query.id as string;

  const { t } = useTranslation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const dispatch = useDispatch();

  const { selectedEmployeeId } = useAppSelector((state) => state.userManagement);

  const handleDrawerClose = () => {
    dispatch(clearSelectedEmployee(undefined));
    setIsSidebarOpen(false);
  };

  const createEmployeeTabs: Tab[] = [
    {
      id: 'employeeDetailsForm',
      content: <EmployeeDetailsForm key={selectedEmployeeId} onCancel={handleDrawerClose} />,
      label: `${t('organization.employeeInformation')}`,
    },
    {
      id: 'employeePermissionsForm',
      content: <EmployeePermissionsForm onCancel={handleDrawerClose} />,
      label: `${t('organization.employeePermissions')}`,
      isDisabled: !selectedEmployeeId,
    },
  ];

  const employeeListingTabs: Tab[] = [
    {
      id: 'activeEmployees',
      content: <EmployeeListing />,
      label: 'Active Employees',
    },
  ];

  return (
    <>
      <Layout heading={`news-feed demo org (${organizationId})`} hasContentWrapperBackground>
        <section className="p-4">
          <Button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            aria-expanded={isSidebarOpen}
            aria-controls={'addEmployeerDrawer'}
          >
            {t('organization.employeeForm.addEmployee')}
          </Button>
          <Tabs tabs={employeeListingTabs} className="mt-8 [&>div[role=tabpanel]]:-mx-4" />
        </section>
      </Layout>
      <Drawer
        onClose={handleDrawerClose}
        isOpen={isSidebarOpen || !!selectedEmployeeId}
        noBackdrop
        id="addEmployeerDrawer"
      >
        <Tabs tabs={createEmployeeTabs} className="-mt-8 -ml-2" />
      </Drawer>
    </>
  );
}
