import { StatusBadge } from './status-badge';

describe('<StatusBadge> tests', () => {
  it('should render in default state', () => {
    cy.mount(<StatusBadge isNew />);
    cy.getByTestId('status-badge').should('exist').should('have.text', 'New');

    cy.mount(<StatusBadge isNew={false} />);
    cy.getByTestId('status-badge').should('exist').should('have.text', 'Updated');
  });
});
