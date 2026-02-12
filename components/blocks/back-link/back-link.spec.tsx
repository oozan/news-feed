import { BackLink } from '@blocks/back-link/back-link';

describe('<BackLink> tests', () => {
  let backLinkText = 'Back';
  const backLinkUrl = '/test';

  it('should render in default state', () => {
    cy.mount(<BackLink url={backLinkUrl} />);

    cy.getByTestId('back-link').should('exist').should('have.text', backLinkText);
  });

  it('should modify rendered text', () => {
    backLinkText = 'test';

    cy.mount(<BackLink url={backLinkUrl}>{backLinkText}</BackLink>);

    cy.getByTestId('back-link').should('exist').should('have.text', backLinkText);
  });

  it('should add custom classname to html element', () => {
    cy.mount(<BackLink url={backLinkUrl} />);
    cy.getByTestId('back-link').should('not.have.class', '!text-9xl');

    cy.mount(<BackLink url={backLinkUrl} className={'!text-9xl'} />);
    cy.getByTestId('back-link').should('have.class', '!text-9xl');
  });
});
