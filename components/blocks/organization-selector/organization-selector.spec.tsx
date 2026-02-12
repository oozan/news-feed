import { OrganizationSelector } from '@blocks/organization-selector/organization-selector';

const mockOrganizations = [
  {
    id: '123456',
    name: 'test organization',
    auth0Id: '123123123',
    sandraId: '123123123123',
    country: 'fi',
    businessId: '123123123',
  },
];

describe('<OrganizationSelector> tests', () => {
  beforeEach(() => {
    cy.intercept('/api/usermgmt/**/organizations', (req) => {
      req.reply({
        statusCode: 200,
        body: {
          data: mockOrganizations,
        },
      });
    });
  });

  it('should have organization list', () => {
    cy.mount(<OrganizationSelector />);

    cy.getByTestId('organizationList').should('exist').children().should('exist');
  });
});
