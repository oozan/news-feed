import { ActionPanel } from './action-panel';

describe('<ActionPanel> tests', () => {
  const mockActions = [{ children: 'mock action', onClick: () => console.log('mock action') }];

  it('should render in default state', () => {
    cy.mount(
      <ActionPanel id={'test-action-panel'} actions={mockActions}>
        Actions
      </ActionPanel>
    );
    cy.getByTestId('action-panel').should('exist');
    cy.getByTestId('action-panel-actions').should('not.exist');
  });

  it('should be toggleable', () => {
    cy.mount(
      <ActionPanel id={'test-action-panel'} actions={mockActions}>
        Actions
      </ActionPanel>
    );

    cy.getByTestId('action-panel-button').click();
    cy.getByTestId('action-panel-actions')
      .should('exist')
      .within(() => {
        cy.getByTestId('action').should('exist').should('have.text', 'mock action');
      });

    cy.getByTestId('action-panel-button').click();
    cy.getByTestId('action-panel-actions').should('not.exist');
  });

  it('should be closable by clicking outside', () => {
    cy.mount(
      <ActionPanel id={'test-action-panel'} actions={mockActions}>
        Actions
      </ActionPanel>
    );

    cy.getByTestId('action-panel-button').click();

    cy.getByTestId('action-panel-actions').should('exist');

    cy.get('body').click('bottomLeft');

    cy.getByTestId('action-panel-actions').should('not.exist');
  });
});
