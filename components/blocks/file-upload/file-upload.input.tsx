import clsx from 'clsx';
import { useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { FileUploadIcon } from './file-upload.icon';

interface FileUploadProps {
  id: string;
  testId?: string;
  isDisabled?: boolean;
}

export const FileUploadInput = ({ id, testId, isDisabled }: FileUploadProps) => {
  const { register } = useFormContext();
  const { t } = useTranslation();

  const fileUploadStyles = clsx(
    'hover:cursor-pointer hover:opacity-75',
    'hover:border-sherpa-blue hover:ring-4 hover:ring-downy/25',
    'focus-within:border-solid focus-within:border-sherpa-blue focus-within:ring-4 focus-within:ring-downy/25'
  );

  return (
    <>
      <label
        htmlFor={id}
        className={clsx(
          'flex flex-col items-center justify-center border border-dashed border-sherpa-blue py-16 transition-all',
          {
            [fileUploadStyles]: !isDisabled,
            ['opacity-25 hover:cursor-not-allowed']: isDisabled,
          }
        )}
        data-testid={testId ? `${testId}-label` : undefined}
      >
        <FileUploadIcon />
        <input
          id={id}
          type="file"
          className="sr-only"
          multiple
          data-testid={testId ? `${testId}-input` : undefined}
          disabled={isDisabled}
          aria-labelledby="labelForFileUpload"
          {...register(id, {
            disabled: isDisabled,
          })}
        />
        <span className="text-[1.25rem]" id="labelForFileUpload" aria-hidden="true">
          {t('documents.dropFilesOrBrowse')}
        </span>
      </label>
    </>
  );
};
