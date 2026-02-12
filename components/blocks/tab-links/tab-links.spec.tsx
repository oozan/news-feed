import { TabLinks } from './tab-links';

describe('<BackLink> tests', () => {
  const tabs = [
    { title: 'test 1', url: '/test-1' },
    { title: 'test 2', url: '/test-2' },
    { title: 'test 3', url: '/test-3' },
  ];

  it('should render in default state', () => {
    cy.mount(<TabLinks tabLinks={tabs} testId="test-tabs" />);

    cy.getByTestId('test-tabs')
      .should('exist')
      .within(() => {
        cy.get('li').eq(0).should('have.text', tabs[0].title);
        cy.get('li').eq(1).should('have.text', tabs[1].title);
        cy.get('li').eq(2).should('have.text', tabs[2].title);
      });
  });

  it('should add custom classname to html element', () => {
    cy.mount(<TabLinks tabLinks={tabs} testId="test-tabs" />);
    cy.getByTestId('test-tabs').should('not.have.class', 'bg-downy');

    cy.mount(<TabLinks tabLinks={tabs} testId="test-tabs" className="bg-downy" />);
    cy.getByTestId('test-tabs').should('have.class', 'bg-downy');
  });
});
