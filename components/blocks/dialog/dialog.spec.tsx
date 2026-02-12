import { Dialog } from './dialog';

let isDialogOpen: boolean;

describe('<Dialog> tests', () => {
  const setDialogState = (state: boolean) => {
    isDialogOpen = state;
  };

  beforeEach(() => {
    isDialogOpen = false;
  });

  it('should render in default state', () => {
    cy.mount(
      <Dialog isDialogOpen={isDialogOpen} setIsDialogOpen={setDialogState}>
        <span data-testid="dialog-child">test child</span>
      </Dialog>
    );

    cy.getByTestId('dialog')
      .should('not.be.visible')
      .within(() => {
        cy.getByTestId('dialog-child').should('not.be.visible');
      });
  });

  it('should be visible when open', () => {
    isDialogOpen = true;

    cy.mount(
      <Dialog isDialogOpen={isDialogOpen} setIsDialogOpen={setDialogState}>
        <span data-testid="dialog-child">test child</span>
      </Dialog>
    );

    cy.getByTestId('dialog')
      .should('be.visible')
      .within(() => {
        cy.getByTestId('dialog-child').should('be.visible');
      });
  });

  it('should close by clicking outside of dialog area (backdrop)', () => {
    isDialogOpen = true;

    cy.mount(
      <Dialog isDialogOpen={isDialogOpen} setIsDialogOpen={setDialogState}>
        <span data-testid="dialog-child">test child</span>
      </Dialog>
    );

    cy.get('dialog').click('bottomLeft');

    cy.getByTestId('dialog').should('not.be.visible');
  });
  it('should not close by clicking outside if isNonCloseable', () => {
    isDialogOpen = true;

    cy.mount(
      <Dialog isDialogOpen={isDialogOpen} setIsDialogOpen={setDialogState} isNonCloseable>
        <span data-testid="dialog-child">test child</span>
      </Dialog>
    );

    cy.get('dialog').click('bottomLeft');

    cy.getByTestId('dialog').should('be.visible');
  });
});
