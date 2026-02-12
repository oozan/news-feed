import clsx from 'clsx';

import { inputLabelStyles } from '@styles/common-styles';

interface CheckboxStandaloneProps {
  id: string;
  label: string;
  checked?: boolean;
  isLabelHidden?: boolean;
  isDisabled?: boolean;
  isAbsolute?: boolean;
  testId?: string;
}

// Checkbox without react-hook-form
export const CheckboxStandalone = ({
  id,
  label,
  checked = false,
  isLabelHidden,
  isDisabled,
  isAbsolute,
  testId,
}: CheckboxStandaloneProps): JSX.Element => {
  return (
    <label
      className={clsx('inline-flex items-center gap-4', { ['opacity-40']: isDisabled })}
      htmlFor={id}
      data-testid={testId}
    >
      <div className="">
        <input
          id={id}
          name={id}
          type="checkbox"
          className={clsx(
            'h-4 w-4 rounded border border-sherpa-blue bg-white',
            'enabled:hover:ring-4 enabled:hover:ring-downy/25 enabled:hover:ring-offset-0',
            'focus:ring-4 focus:ring-downy/40 focus:ring-offset-0',
            'checked:text-sherpa-blue'
          )}
          defaultChecked={checked}
          disabled={isDisabled}
          data-testid={testId ? `${testId}-checkbox` : undefined}
        />
      </div>
      {isAbsolute && <span className="absolute inset-0" aria-hidden="true" />}
      <span className={clsx('', inputLabelStyles(isLabelHidden))} data-testid={testId ? `${testId}-label` : undefined}>
        {label}
      </span>
    </label>
  );
};
