import clsx from 'clsx';
import { useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { AccountorCompanyDto } from '@redux/api/generated/companyInformationPortalApi';

interface OrganizationCompanySelectFormItemProps extends AccountorCompanyDto {
  fieldName: string;
}

export const OrganizationCompanySelectFormItem = ({
  businessId,
  name,
  fieldName,
}: OrganizationCompanySelectFormItemProps) => {
  const { t } = useTranslation();

  const { register, watch, setValue } = useFormContext();

  const isChecked = watch(fieldName) === businessId;

  return (
    <label
      className={clsx(
        'relative inline-flex w-full items-center gap-3 rounded border border-sherpa-blue p-4 text-sherpa-blue',
        ' hover:cursor-pointer hover:bg-downy/10',
        'focus-within:bg-downy/10',
        {
          ['opacity-40']: false,
        }
      )}
      htmlFor={businessId}
    >
      <input
        id={businessId}
        type="radio"
        value={businessId}
        className={clsx(
          'group peer relative h-4 w-4 rounded-full border border-sherpa-blue bg-white',
          'enabled:hover:ring-4 enabled:hover:ring-downy/25 enabled:hover:ring-offset-0',
          'focus:ring-4 focus:ring-downy/40 focus:ring-offset-0',
          'checked:border-white checked:text-white',
          'after:absolute after:left-1/2 after:top-1/2 after:hidden after:h-[10px] after:w-[10px] after:-translate-x-1/2 after:-translate-y-1/2 after:rounded-full after:bg-sherpa-blue checked:after:block'
        )}
        onClick={() => {
          if (isChecked) {
            setValue(fieldName, false, {
              shouldDirty: true,
              shouldValidate: true,
              shouldTouch: true,
            });
          }
        }}
        onKeyUp={(e) => {
          if (e.key === ' ' || e.key === 'Escape') {
            if (isChecked) {
              setValue(fieldName, false, {
                shouldDirty: true,
                shouldValidate: true,
                shouldTouch: true,
              });
              e.preventDefault();
            }
          }
        }}
        {...register(fieldName, { required: true })}
      />
      <div
        className={clsx(
          'ml-4 flex gap-2 truncate leading-none',
          'text-sherpa-blue',
          'after:absolute after:inset-0 after:-z-10 after:hidden after:bg-sherpa-blue peer-checked:text-white peer-checked:after:block'
        )}
      >
        <span className="truncate">{name}</span>
        <span className="opacity-80">
          <span className="sr-only">{t('organization.organizationForm.businessID')}</span>({businessId})
        </span>
      </div>
    </label>
  );
};
