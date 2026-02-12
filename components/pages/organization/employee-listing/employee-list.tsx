import clsx from 'clsx';
import { useDispatch } from 'react-redux';

import { useEmployeeActions } from '@hooks/organization/useEmployeeActions';
import { EmployeeListRow } from '@page-components/organization/employee-listing/employee-list-row';
import { EmployeeListTableHead } from '@page-components/organization/employee-listing/employee-list.tableHead';
import { PortalUserDto } from '@redux/api/generated/userManagementPortalApi';
import { setSelectedEmployee } from '@redux/reducer/userManagement.reducer';

type EmployeeListProps = {
  employees: PortalUserDto[];
};
export const EmployeeList = ({ employees }: EmployeeListProps) => {
  const dispatch = useDispatch();
  const editEmployee = (id: string) => dispatch(setSelectedEmployee(id));

  const getEmployeeActions = useEmployeeActions(editEmployee);

  return (
    <table className={clsx('max-lg:flex max-lg:bg-wild-sand lg:w-full')}>
      <EmployeeListTableHead />
      <tbody className="max-lg:w-full max-lg:space-y-2">
        {employees.map((employee) => {
          const actions = getEmployeeActions({ id: employee.userId });

          return <EmployeeListRow key={employee.userId} {...employee} actions={actions} />;
        })}
      </tbody>
    </table>
  );
};
