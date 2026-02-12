import clsx from 'clsx';
import { useFormContext } from 'react-hook-form';

import { inputLabelStyles } from '@styles/common-styles';

interface CheckboxProps {
  id: string;
  label: string;
  isLabelHidden?: boolean;
  isDisabled?: boolean;
  isAbsolute?: boolean;
  testId?: string;
  value?: string;
  name?: string;
}

export const Checkbox = ({
  id,
  label,
  isLabelHidden,
  isDisabled,
  isAbsolute,
  testId,
  value = undefined,
  name,
}: CheckboxProps): JSX.Element => {
  const { register } = useFormContext();

  return (
    <label
      className={clsx('inline-flex items-center gap-4', { ['opacity-40']: isDisabled })}
      htmlFor={id}
      data-testid={testId}
    >
      <input
        id={id}
        type="checkbox"
        className={clsx(
          'h-4 w-4 rounded border border-sherpa-blue bg-white',
          'enabled:hover:ring-4 enabled:hover:ring-downy/25 enabled:hover:ring-offset-0',
          'focus:ring-4 focus:ring-downy/40 focus:ring-offset-0',
          'checked:text-sherpa-blue'
        )}
        value={value}
        data-testid={testId ? `${testId}-checkbox` : undefined}
        {...register(name ?? id, { disabled: isDisabled })}
      />
      {isAbsolute && <span className="absolute inset-0" aria-hidden="true" />}
      <span className={clsx('', inputLabelStyles(isLabelHidden))} data-testid={testId ? `${testId}-label` : undefined}>
        {label}
      </span>
    </label>
  );
};
