import { RadioGroup } from './radio-group';

describe('Radiogroup tests', () => {
  const radioButtons = [
    { id: 'radio1', label: 'radio1' },
    { id: 'radio2', label: 'radio2' },
    { id: 'radio3', label: 'radio3' },
  ];

  it('should render in default state', () => {
    cy.mount(<RadioGroup radioButtons={radioButtons} name="test" testId="test-radio-group" />);

    cy.getByTestId('test-radio-group')
      .should('exist')
      .within(() => {
        cy.get('label span').eq(0).should('have.text', radioButtons[0].label);
        cy.get('label span').eq(1).should('have.text', radioButtons[1].label);
        cy.get('label span').eq(2).should('have.text', radioButtons[2].label);
      });
  });
});
