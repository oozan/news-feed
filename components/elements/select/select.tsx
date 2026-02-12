import { ErrorMessage } from '@hookform/error-message';
import clsx from 'clsx';
import { ChangeEvent } from 'react';
import { useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { inputLabelStyles, inputStateStyles } from '@styles/common-styles';

export interface SelectProps {
  children: React.ReactNode;
  id: string;
  isRequired?: boolean;
  isDisabled?: boolean;
  options: Option[];
  defaultValue?: string;
  className?: string;
  handleOnChange?(event: ChangeEvent<HTMLSelectElement>): void;
  testId?: string;
  isInline?: boolean;
  isLabelHidden?: boolean;
}

export interface Option {
  value: string;
  label: string;
}

export const Select = ({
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
  isLabelHidden,
}: SelectProps): JSX.Element => {
  const { t } = useTranslation();

  const {
    register,
    formState: { errors },
  } = useFormContext();

  const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    if (!handleOnChange) return null;

    handleOnChange(event);
  };

  const hasError = Object.keys(errors).includes(id);

  return (
    <section
      className={clsx('grid', {
        [className]: true,
        ['lg:grid-cols-[1fr,2fr] lg:items-start lg:gap-x-4']: isInline,
      })}
      data-testid={testId}
    >
      <label htmlFor={id} className={inputLabelStyles(isLabelHidden)} data-testid={`${testId}-label`}>
        {children}
      </label>
      <select
        data-testid={`${testId}-select`}
        id={id}
        className={clsx('px-4 py-2 pr-10', inputStateStyles(hasError))}
        defaultValue={defaultValue}
        aria-required={isRequired}
        disabled={isDisabled}
        {...register(id, {
          disabled: isDisabled,
          onChange: handleChange,
          required: isRequired && t('common.errors.required'),
        })}
      >
        {options.map(({ value, label }) => (
          <option value={value} key={value}>
            {label}
          </option>
        ))}
      </select>
      <ErrorMessage errors={errors} name={id} as="p" className="col-start-2 mt-1 font-bold text-carnation" />
    </section>
  );
};
