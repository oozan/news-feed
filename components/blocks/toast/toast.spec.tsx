import { Toast, ToastMessageTypes } from './toast';

describe('<Toast> tests', () => {
  const mockMessage = 'test message';

  it('should render in default state', () => {
    cy.mount(<Toast id="toast" message={mockMessage} type={ToastMessageTypes.SUCCESS} />);
    cy.getByTestId('toast-item').should('exist').should('have.data', 'toastType', ToastMessageTypes.SUCCESS);

    cy.getByTestId('toast-item').within(() => {
      cy.getByTestId('heading').should('have.text', mockMessage);
    });

    cy.mount(<Toast id="toast" message={mockMessage} type={ToastMessageTypes.ERROR} />);
    cy.getByTestId('toast-item').should('exist').should('have.data', 'toastType', ToastMessageTypes.ERROR);

    cy.mount(<Toast id="toast" message={mockMessage} type={ToastMessageTypes.WARNING} />);
    cy.getByTestId('toast-item').should('exist').should('have.data', 'toastType', ToastMessageTypes.WARNING);
  });
});
