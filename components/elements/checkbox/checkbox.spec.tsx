import { CheckboxStandalone } from './checkbox.standalone';

describe('<Checkbox> tests', () => {
  const checkboxId = 'custom-checkbox';
  const checkboxLabel = 'test-label';

  it('should render in default state', () => {
    cy.mount(<CheckboxStandalone id={checkboxId} testId="form-item-checkbox" label={checkboxLabel} />);

    cy.getByTestId('form-item-checkbox').should('exist').should('have.prop', 'for', checkboxId);
    cy.getByTestId('form-item-checkbox-label')
      .should('exist')
      .should('have.text', checkboxLabel)
      .should('not.have.class', 'sr-only');
    cy.getByTestId('form-item-checkbox-checkbox').should('exist').should('have.id', checkboxId);
  });

  it('should modify checked attribute', () => {
    cy.mount(<CheckboxStandalone id={checkboxId} testId="form-item-checkbox" label={checkboxLabel} />);
    cy.getByTestId('form-item-checkbox').should('not.have.attr', 'checked');

    cy.mount(<CheckboxStandalone id={checkboxId} testId="form-item-checkbox" label={checkboxLabel} checked />);
    cy.getByTestId('form-item-checkbox-checkbox').should('have.attr', 'checked');
  });

  it('should modify disabled attribute', () => {
    cy.mount(<CheckboxStandalone id={checkboxId} testId="form-item-checkbox" label={checkboxLabel} />);
    cy.getByTestId('form-item-checkbox').should('not.have.attr', 'disabled');

    cy.mount(<CheckboxStandalone id={checkboxId} testId="form-item-checkbox" label={checkboxLabel} isDisabled />);
    cy.getByTestId('form-item-checkbox-checkbox').should('have.attr', 'disabled');
  });

  it('should hide checkbox label', () => {
    cy.mount(<CheckboxStandalone id={checkboxId} testId="form-item-checkbox" label={checkboxLabel} isLabelHidden />);
    cy.getByTestId('form-item-checkbox-label')
      .should('exist')
      .should('have.text', checkboxLabel)
      .should('have.class', 'sr-only');
  });
});
