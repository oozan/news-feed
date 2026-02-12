export interface DocumentDepartment {
  name: string;
  id: string;
}

export enum Departments {
  HR = 'HR',
  PAYROLL = 'Payroll',
  GENERAL = 'General',
  MANAGEMENT = 'Management',
  FINANCE = 'Finance',
}

export const documentDepartmentsFixture: DocumentDepartment[] = [
  { id: '1', name: 'HR' },
  { id: '2', name: 'Payroll' },
  { id: '3', name: 'General' },
  { id: '4', name: 'Management' },
  { id: '5', name: 'Finance' },
];
