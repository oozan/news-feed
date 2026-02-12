import { Breadcrumbs } from './breadcrumbs';

describe('<Breadcrumbs> tests', () => {
  it('should render in default state', () => {
    cy.mount(<Breadcrumbs />, {
      customRouter: {
        pathname: '/documents/upload',
      },
    });

    cy.getByTestId('breadcrumbs')
      .should('exist')
      .within(() => {
        cy.getByTestId('breadcrumb').eq(0).children('a').should('have.attr', 'href', '/documents');
        cy.getByTestId('breadcrumb').eq(1).children('a').should('have.attr', 'href', '/documents/upload');
      });
  });

  it('should render nothing when no pathname present', () => {
    cy.mount(<Breadcrumbs />);

    cy.getByTestId('breadcrumbs').should('not.exist');
  });
});
