import { Auth } from './auth';

import { mockSessionUndefined } from '@mocks/mockSession';

describe('<Auth> tests', () => {
  it('should render in default state', () => {
    cy.mount(<Auth />, { session: mockSessionUndefined });

    cy.getByTestId('auth-login-flow-start').should('exist');
  });

  it('should render child when authenticated', () => {
    cy.mount(
      <Auth>
        <div data-testid="test-child" />
      </Auth>
    );

    cy.getByTestId('auth-login-flow-start').should('not.exist');
    cy.getByTestId('test-child').should('exist');
  });
});
