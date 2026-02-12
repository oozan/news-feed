import clsx from 'clsx';
import { ChangeEvent } from 'react';
import { useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { inputLabelStyles } from '@styles/common-styles';

export interface RadioProps {
  id: string;
  isRequired?: boolean;
  label: string;
  checked?: boolean;
  isLabelHidden?: boolean;
  isDisabled?: boolean;
  handleOnChange?(event: ChangeEvent<HTMLSelectElement>): void;
  isAbsolute?: boolean;
  testId?: string;
  name?: string;
}

export const Radio = ({
  id,
  isRequired,
  label,
  checked = false,
  isLabelHidden,
  isDisabled,
  handleOnChange = () => {},
  isAbsolute,
  testId,
  name,
}: RadioProps): JSX.Element => {
  const { t } = useTranslation();
  const { register } = useFormContext();

  const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    if (!handleOnChange) return null;

    handleOnChange(event);
  };

  return (
    <label
      className={clsx('inline-flex items-center gap-3', { ['opacity-40']: isDisabled })}
      htmlFor={id}
      data-testid={testId}
    >
      <div className="">
        <input
          id={id}
          type="radio"
          value={label}
          className={clsx(
            'h-4 w-4 rounded-full border border-sherpa-blue bg-white',
            'enabled:hover:ring-4 enabled:hover:ring-downy/25 enabled:hover:ring-offset-0',
            'focus:ring-4 focus:ring-downy/40 focus:ring-offset-0',
            'checked:text-sherpa-blue'
          )}
          defaultChecked={checked}
          disabled={isDisabled}
          data-testid={testId ? `${testId}-radio` : undefined}
          {...register(name || id, {
            disabled: isDisabled,
            onChange: handleChange,
            required: isRequired && t('common.errors.required'),
          })}
        />
      </div>
      {isAbsolute && <span className="absolute inset-0" aria-hidden="true" />}
      <span className={clsx('', inputLabelStyles(isLabelHidden))} data-testid={testId ? `${testId}-label` : undefined}>
        {label}
      </span>
    </label>
  );
};
