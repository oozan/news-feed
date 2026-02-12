import { useTranslation } from 'react-i18next';

import { Radio, RadioProps } from '@elements/radio/radio';
import { inputLabelStyles } from '@styles/common-styles';

interface RadioGroupProps {
  className?: string;
  radioButtons: RadioProps[];
  name: string;
  testId?: string;
}

export const RadioGroup = ({ className = '', radioButtons, name, testId }: RadioGroupProps) => {
  const { t } = useTranslation();
  return (
    <div className={`grid lg:grid-cols-[1fr,2fr] lg:items-start lg:gap-x-4 ${className}`} data-testid={testId}>
      <span className={inputLabelStyles(false)}>{t('organization.employeeForm.gender.label')}</span>
      <span className="flex flex-col">
        {radioButtons.map((radioButton) => (
          <Radio key={radioButton.id} name={name} {...radioButton} />
        ))}
      </span>
    </div>
  );
};
