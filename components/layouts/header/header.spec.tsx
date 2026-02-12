import React from 'react';

import { Header } from '@layouts/header/header';

describe('<Header> tests', () => {
  it('should render in default state', () => {
    cy.mount(<Header />);

    cy.getByTestId('header').should('exist');
  });

  it('should add custom classname to html element', () => {
    cy.mount(<Header />);
    cy.getByTestId('header').should('not.have.class', 'bg-carnation');

    cy.mount(<Header className="bg-carnation" />);
    cy.getByTestId('header').should('have.class', 'bg-carnation');
  });

  it('should add heading to html element', () => {
    cy.mount(<Header />);
    cy.getByTestId('header').within(() => {
      cy.getByTestId('heading').should('not.equal', 'H1');
    });

    cy.mount(<Header heading="Test heading" />);
    cy.getByTestId('header').within(() => {
      cy.getByTestId('heading').should('exist', 'Test heading').should('have.prop', 'tagName').should('equal', 'H1');
    });
  });
});
