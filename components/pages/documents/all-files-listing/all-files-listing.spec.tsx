import { AllFilesListing } from './all-files-listing';

const getMetadataFixture = (documentType: string) => ({
  ticketId: 'irrelevant',
  id: '1',
  fileName: 'irrelevant',
  fileSize: 0,
  fileMimeType: 'irrelevant',
  fileDatetimeCreated: '2023-03-02T12:02:00Z',
  fileDatetimeLastModified: '2023-03-02T12:02:00Z',
  uploadedByUser: 'irrelevant',
  lastModifiedByUser: 'irrelevant',
  documentType,
  year: 'irrelevant',
  period: 'irrelevant',
  documentCategory: 'irrelevant',
  permissions: 'irrelevant',
  organizationId: 'irrelevant',
  clientId: 'irrelevant',
  department: 'irrelevant',
  state: 'irrelevant',
});

describe('<AllFilesListing> tests', () => {
  beforeEach(() => {
    cy.intercept('/api/documents/files**', (req) => {
      req.reply({
        statusCode: 200,
        body: {
          data: [getMetadataFixture(req.query.directory as string)],
        },
      });
    });
    cy.intercept('/api/documents/upload-process/open', { statusCode: 404 });
  });

  it('renders in default state', () => {
    cy.mount(<AllFilesListing types={[]} />);
    cy.getByTestId('filelist').should('not.exist');
  });

  it('shows files of specific type', () => {
    cy.mount(<AllFilesListing types={['finance']} />);

    cy.getByTestId('filelist').should('exist');
    cy.getByTestId('filelist').find('tbody').find('tr').should('have.length', 1);
    cy.getByTestId('filelist').find('tbody').find('tr').eq(0).find('td').contains('Finance').should('exist');
  });

  it('shows files of multiple types', () => {
    cy.mount(<AllFilesListing types={['hr', 'payroll', 'management']} />);

    cy.getByTestId('filelist').find('tbody').should('exist');
    cy.getByTestId('filelist')
      .find('tbody')
      .find('tr')
      .should(($tr) => {
        expect($tr).to.have.length(3);
        expect($tr.eq(0).find('td')).to.contain('HR');
        expect($tr.eq(1).find('td')).to.contain('Payroll');
        expect($tr.eq(2).find('td')).to.contain('Management');
      });
  });
});
