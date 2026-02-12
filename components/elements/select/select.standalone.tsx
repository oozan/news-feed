import clsx from 'clsx';
import { ChangeEvent } from 'react';

import { SelectProps } from './select';

// Select without react-hook-form
export const SelectStandalone = ({
  children,
  id,
  isRequired = false,
  options,
  defaultValue,
  className = '',
  testId,
  isDisabled,
  handleOnChange = () => {},
  isInline,
}: SelectProps): JSX.Element => {
  const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    if (!handleOnChange) return null;

    handleOnChange(event);
  };

  return (
    <section
      className={clsx('grid', {
        [className]: true,
        ['lg:grid-cols-[20%,1fr] lg:items-start lg:gap-4']: isInline,
      })}
      data-testid={testId}
    >
      <label htmlFor={id} className={clsx('')} data-testid={`${testId}-label`}>
        {children}
      </label>
      <select
        data-testid={`${testId}-select`}
        id={id}
        className="border border-black px-4 py-2 pr-10 hover:cursor-pointer"
        required={isRequired}
        defaultValue={defaultValue}
        disabled={isDisabled}
        onChange={handleChange}
      >
        {options.map(({ value, label }) => (
          <option value={value} key={value}>
            {label}
          </option>
        ))}
      </select>
    </section>
  );
};
