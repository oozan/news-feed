import { Radio } from './radio';

describe('<radio> tests', () => {
  const radioId = 'custom-radio';
  const radioLabel = 'test-label';

  it('should render in default state', () => {
    cy.mount(<Radio id={radioId} testId="form-item-radio" label={radioLabel} />);

    cy.getByTestId('form-item-radio').should('exist').should('have.prop', 'for', radioId);
    cy.getByTestId('form-item-radio-label')
      .should('exist')
      .should('have.text', radioLabel)
      .should('not.have.class', 'sr-only');
    cy.getByTestId('form-item-radio-radio').should('exist').should('have.id', radioId);
  });

  it('should modify checked attribute', () => {
    cy.mount(<Radio id={radioId} testId="form-item-radio" label={radioLabel} />);
    cy.getByTestId('form-item-radio').should('not.have.attr', 'checked');

    cy.mount(<Radio id={radioId} testId="form-item-radio" label={radioLabel} checked />);
    cy.getByTestId('form-item-radio-radio').should('have.attr', 'checked');
  });

  it('should modify disabled attribute', () => {
    cy.mount(<Radio id={radioId} testId="form-item-radio" label={radioLabel} />);
    cy.getByTestId('form-item-radio').should('not.have.attr', 'disabled');

    cy.mount(<Radio id={radioId} testId="form-item-radio" label={radioLabel} isDisabled />);
    cy.getByTestId('form-item-radio-radio').should('have.attr', 'disabled');
  });

  it('should hide radio label', () => {
    cy.mount(<Radio id={radioId} testId="form-item-radio" label={radioLabel} isLabelHidden />);
    cy.getByTestId('form-item-radio-label')
      .should('exist')
      .should('have.text', radioLabel)
      .should('have.class', 'sr-only');
  });
});
