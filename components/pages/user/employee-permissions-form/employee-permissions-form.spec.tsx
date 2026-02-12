import { EmployeePermissionsForm } from './employee-permissions-form';

import { UsersControllerGetUserCurrentRolesApiResponse } from '@redux/api/generated/userManagementPortalApi';

const mockData: Pick<UsersControllerGetUserCurrentRolesApiResponse, 'data'> = {
  data: [
    {
      portalFunction: 'ACCOUNTOR_COUNTRY',
      scopes: ['DK', 'FI', 'NO', 'SE'],
      allPermissions: ['ADMIN'],
      currentPermissions: [],
    },
    {
      portalFunction: 'ACCOUNTOR_FRANCHISEE',
      scopes: ['FRANCHISEE'],
      allPermissions: ['ADMIN'],
      currentPermissions: [],
    },
    {
      portalFunction: 'CUSTOMER',
      scopes: ['GLOBAL'],
      allPermissions: ['ADMIN'],
      currentPermissions: [],
    },
    {
      portalFunction: 'DOCUMENTS',
      scopes: ['FINANCE', 'GENERAL', 'HR', 'MANAGEMENT', 'PAYROLL'],
      allPermissions: ['READ', 'WRITE'],
      currentPermissions: [
        'DOCUMENTS:GENERAL:WRITE',
        'DOCUMENTS:HR:READ',
        'DOCUMENTS:FINANCE:READ',
        'DOCUMENTS:HR:WRITE',
        'DOCUMENTS:GENERAL:READ',
        'DOCUMENTS:PAYROLL:READ',
        'DOCUMENTS:FINANCE:WRITE',
        'DOCUMENTS:MANAGEMENT:WRITE',
        'DOCUMENTS:MANAGEMENT:READ',
        'DOCUMENTS:PAYROLL:WRITE',
      ],
    },
    {
      portalFunction: 'NEWS_AND_ANNOUNCEMENTS',
      scopes: ['FINANCE', 'GENERAL', 'GLOBAL', 'HR', 'MANAGEMENT', 'PAYROLL'],
      allPermissions: ['READ'],
      currentPermissions: [],
    },
  ],
};

describe.only('<EmployeePermissionsForm> tests', () => {
  beforeEach(() => {
    cy.intercept('/api/usermgmt/**/roles', (req) => {
      req.reply({
        statusCode: 200,
        body: mockData,
      });
    });
  });

  it('should render in default state', () => {
    cy.mount(<EmployeePermissionsForm onCancel={() => {}} />, {
      state: { userManagement: { selectedEmployeeId: '123' } },
    });

    cy.getByTestId('employeePermissionForm').should('exist');

    cy.get('#accordion-toggle-DOCUMENTS').click();
    cy.get('#accordion-panel-DOCUMENTS').within(() => {
      cy.get('input').each((input) => cy.wrap(input).should('be.checked'));
    });
  });

  it('should deselect all other checkboxes when admin is selected and be disabled', () => {
    cy.mount(<EmployeePermissionsForm onCancel={() => {}} />, {
      state: { userManagement: { selectedEmployeeId: '123' } },
    });

    cy.getByTestId('accordion-toggle').click({ multiple: true });

    cy.get('#CUSTOMER\\:GLOBAL\\:ADMIN').check();

    cy.getByTestId('accordion').each((accordion) =>
      cy.wrap(accordion).within(() => {
        cy.get('input').each((input) => {
          if (input[0].id === 'CUSTOMER:GLOBAL:ADMIN') {
            return cy.wrap(input).should('be.checked');
          }

          return cy.wrap(input).should('not.be.checked').should('be.disabled');
        });
      })
    );
  });
});
