import clsx from 'clsx';

import { FileUploadInput } from './file-upload.input';

interface FileUploadProps {
  className?: string;
  id: string;
  testId?: string;
  isDisabled?: boolean;
}

export const FileUpload = ({ className = '', id, testId = 'file-upload', isDisabled }: FileUploadProps) => {
  return (
    <div className={clsx('', { [className]: true })} data-testid={testId}>
      <FileUploadInput id={id} testId={testId} isDisabled={isDisabled} />
    </div>
  );
};
