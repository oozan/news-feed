import { Accordion } from './accordion';

describe('<Accordion> tests', () => {
  const mockLabel = 'Accordion';

  it('should render in default state', () => {
    cy.mount(
      <Accordion label={mockLabel} id="accordion">
        <span data-testid="child"></span>
      </Accordion>
    );

    cy.getByTestId('accordion')
      .should('exist')
      .within(() => {
        cy.getByTestId('accordion-toggle').should('be.visible').should('have.text', mockLabel);
        cy.getByTestId('accordion-panel').should('have.attr', 'aria-hidden', 'true');
      });
  });

  it('should render toggleable', () => {
    cy.mount(
      <Accordion label={mockLabel} id="accordion">
        <span data-testid="child"></span>
      </Accordion>
    );

    cy.getByTestId('accordion-toggle').click();

    cy.getByTestId('accordion').within(() => {
      cy.getByTestId('accordion-panel').should('have.attr', 'aria-hidden', 'false');
    });
  });
});
