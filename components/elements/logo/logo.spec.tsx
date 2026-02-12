import { Logo } from '@elements/logo/logo';

describe('<Logo> tests', () => {
  it('should render in default state', () => {
    cy.mount(<Logo />);

    cy.getByTestId('logo').should('exist');
    cy.getByTestId('logo').should('have.prop', 'tagName').should('equal', 'svg');
  });

  it('should add custom test-id to html element', () => {
    cy.mount(<Logo testId="test-logo" />);

    cy.getByTestId('test-logo').should('exist');
  });

  it('should add custom classname to html element', () => {
    cy.mount(<Logo />);
    cy.getByTestId('logo').should('not.have.class', 'text-carnation');

    cy.mount(<Logo className="text-carnation" />);
    cy.getByTestId('logo').should('have.class', 'text-carnation');
  });

  it('should render with correct html element', () => {
    cy.mount(<Logo isCondensed />);

    cy.getByTestId('logo-condensed').should('exist');
  });
});
