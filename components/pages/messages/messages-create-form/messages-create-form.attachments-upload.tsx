import clsx from 'clsx';

import { FileUpload } from '@blocks/file-upload/file-upload';
import { inputLabelStyles } from '@styles/common-styles';

interface MessagesCreateFormProps {
  className?: string;
}

export const MessagesCreateFormAttachmentsUpload = ({ className = '' }: MessagesCreateFormProps) => {
  return (
    <div className={clsx('grid lg:grid-cols-[20%,1fr] lg:items-start lg:gap-4', { [className]: true })}>
      <span className={inputLabelStyles()} id="uploadBlockLabel">
        Attachments
      </span>
      <FileUpload id="messageAttachments" />
    </div>
  );
};
