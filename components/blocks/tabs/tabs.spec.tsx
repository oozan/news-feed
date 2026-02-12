import { Tabs } from './tabs';

describe('<Tabs> tests', () => {
  const mockTabs = [
    { id: 'tab1', label: 'Tab 1', content: <span>Tab 1</span> },
    { id: 'tab2', label: 'Tab 2', content: <span>Tab 2</span> },
  ];

  it('should render in default state', () => {
    cy.mount(<Tabs tabs={mockTabs} />);

    cy.getByTestId('tabs').should('exist');

    cy.getByTestId('tab-active').should('have.text', 'Tab 1');
    cy.getByTestId('tab').should('have.text', 'Tab 2');

    cy.getByTestId('tabpanel-active').should('have.text', 'Tab 1');
  });

  it('should have non-default tab active', () => {
    cy.mount(<Tabs tabs={mockTabs} activeIndex={2} />);

    cy.getByTestId('tab-active').should('have.text', 'Tab 2');
    cy.getByTestId('tab').should('have.text', 'Tab 1');

    cy.getByTestId('tabpanel-active').should('have.text', 'Tab 2');
  });

  it('should modify tabpanel content when tab is activated', () => {
    cy.mount(<Tabs tabs={mockTabs} />);

    cy.getByTestId('tabpanel-active').should('have.text', 'Tab 1');

    cy.getByTestId('tab').click();

    cy.getByTestId('tabpanel-active').should('have.text', 'Tab 2');
  });
});
