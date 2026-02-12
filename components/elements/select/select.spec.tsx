import { UseFormReturn, FieldValues, UseFormRegisterReturn } from 'react-hook-form';

import { Option, Select } from '@elements/select/select';
import { mockUseFormClass } from '@mocks/mockUseFormClass';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let mockUseForm: UseFormReturn<FieldValues, any>;
let mockOnChange: UseFormRegisterReturn['onChange'];

describe('<Select> tests', () => {
  const selectLabel = 'Input test';
  const selectId = 'inputTest';
  const selectOptions: Option[] = [
    { value: '1', label: 'Test option 1' },
    { value: '2', label: 'Test option 2' },
  ];

  beforeEach(() => {
    mockUseForm = mockUseFormClass(cy, {
      register: () => ({
        onChange: mockOnChange,
        onBlur: cy.stub(),
        ref: cy.stub(),
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        name: 'dummy' as any,
      }),
    });
    mockOnChange = cy.stub();
  });

  it('should render in default state', () => {
    cy.mount(
      <Select testId="test-select" id={selectId} options={selectOptions}>
        {selectLabel}
      </Select>
    );

    cy.getByTestId('test-select').should('exist');
    cy.getByTestId('test-select-label')
      .should('exist')
      .should('have.text', selectLabel)
      .should('have.prop', 'for', selectId);
    cy.getByTestId('test-select-select').should('exist').should('have.id', selectId);
    cy.getByTestId('test-select-select')
      .should('exist')
      .within(() => {
        cy.get('option').eq(0).should('have.value', selectOptions[0].value);
        cy.get('option').eq(1).should('have.value', selectOptions[1].value);
      });
  });

  it('should modify required attribute', () => {
    cy.mount(
      <Select testId="test-select" id={selectId} options={selectOptions}>
        {selectLabel}
      </Select>
    );

    cy.getByTestId('test-select-select').should('have.attr', 'aria-required', 'false');

    cy.mount(
      <Select testId="test-select" id={selectId} options={selectOptions} isRequired>
        {selectLabel}
      </Select>
    );

    cy.getByTestId('test-select-select').should('have.attr', 'aria-required', 'true');
  });

  it('should modify disabled attribute', () => {
    cy.mount(
      <Select testId="test-select" id={selectId} options={selectOptions}>
        {selectLabel}
      </Select>
    );

    cy.getByTestId('test-select-select').should('not.have.attr', 'disabled');

    cy.mount(
      <Select testId="test-select" id={selectId} options={selectOptions} isDisabled>
        {selectLabel}
      </Select>
    );

    cy.getByTestId('test-select-select').should('have.attr', 'disabled');
  });

  it('should add custom classname to html element', () => {
    cy.mount(
      <Select testId="test-select" id={selectId} options={selectOptions}>
        {selectLabel}
      </Select>
    );
    cy.getByTestId('test-select').should('not.have.class', 'opacity-50');

    cy.mount(
      <Select testId="test-select" id={selectId} options={selectOptions} className="opacity-50">
        {selectLabel}
      </Select>
    );
    cy.getByTestId('test-select').should('have.class', 'opacity-50');
  });

  it('should default to correct value', () => {
    cy.mount(
      <Select testId="test-select" id={selectId} options={selectOptions}>
        {selectLabel}
      </Select>
    );
    cy.getByTestId('test-select-select').should('not.have.value');

    cy.mount(
      <Select testId="test-select" id={selectId} options={selectOptions} defaultValue={selectOptions[1].value}>
        {selectLabel}
      </Select>
    );
    cy.getByTestId('test-select-select').should('have.value', selectOptions[1].value);
  });

  it('should invoke onChange event when select is changed', () => {
    const mockHandleChange = cy.stub();

    cy.mount(
      <Select testId="test-select" id={selectId} options={selectOptions} handleOnChange={mockHandleChange}>
        {selectLabel}
      </Select>,
      { formMethods: mockUseForm }
    );

    cy.getByTestId('test-select-select').select(1);
    cy.wrap(mockOnChange).should('have.been.called');
  });
});
