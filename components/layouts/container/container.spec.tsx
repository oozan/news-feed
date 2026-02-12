import { Container } from '@layouts/container/container';

describe('<Container> tests', () => {
  it.only('should render in default state', () => {
    cy.mount(
      <Container testId="test-container">
        <span data-testid="test-child" />
      </Container>
    );

    cy.getByTestId('test-container')
      .should('exist')
      .within(() => {
        cy.getByTestId('test-child').should('exist');
      });
    cy.getByTestId('test-container').should('have.class', 'max-w-[1200px]');
  });

  it('should render with correct html element depending on variant', () => {
    cy.mount(
      <Container testId="test-container" variant="large">
        <span />
      </Container>
    );

    cy.getByTestId('test-container').should('exist');
    cy.getByTestId('test-container').should('have.class', 'max-w-[1440px]');
  });

  it('should add custom classname to html element', () => {
    cy.mount(
      <Container testId="test-container">
        <span />
      </Container>
    );
    cy.getByTestId('test-container').should('not.have.class', 'bg-carnation');

    cy.mount(
      <Container testId="test-container" className="bg-carnation">
        <span />
      </Container>
    );
    cy.getByTestId('test-container').should('have.class', 'bg-carnation');
  });
});
