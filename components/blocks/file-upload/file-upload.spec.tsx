import { FileUpload } from './file-upload';

describe('<FileUpload> tests', () => {
  it('should render in default state', () => {
    cy.mount(<FileUpload id="testFileUpload" />);

    cy.getByTestId('file-upload')
      .should('exist')
      .within(() => {
        cy.getByTestId('file-upload-label').should('exist');
        cy.getByTestId('file-upload-input').should('exist');
      });
  });

  it('should add custom test-id to html element', () => {
    cy.mount(<FileUpload id="testFileUpload" testId="mock-test-id" />);

    cy.getByTestId('mock-test-id').should('exist');
  });

  it('should add custom classname to html element', () => {
    cy.mount(<FileUpload id="testFileUpload" />);
    cy.getByTestId('file-upload').should('not.have.class', 'bg-downy');

    cy.mount(<FileUpload id="testFileUpload" className="bg-downy" />);
    cy.getByTestId('file-upload').should('have.class', 'bg-downy');
  });
});
