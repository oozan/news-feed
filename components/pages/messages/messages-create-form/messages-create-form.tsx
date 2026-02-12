import clsx from 'clsx';
import { useState } from 'react';
import { useForm } from 'react-hook-form';

import { MessagesCreateFormAttachmentsUpload } from './messages-create-form.attachments-upload';

import { Loader } from '@blocks/loader/loader';
import { TextEditorDynamic } from '@blocks/text-editor/text-editor.dynamic';
import { Button } from '@elements/button/button';
import { Form } from '@elements/form/form';
import { Input } from '@elements/input/input';
import { Select } from '@elements/select/select';
import { useUser } from '@hooks/useUser';

interface CreateMessageFormFields {
  messageRequester: string;
  messageSubject: string;
  messageTicketId: string;
  messageCreateTextEditor: string;
  messageAttachments: FileList;
}

interface MessagesCreateFormProps {
  className?: string;
}

export const MessagesCreateForm = ({ className = '' }: MessagesCreateFormProps) => {
  const [isEditorVisible, setIsEditorVisible] = useState(false);
  const { email } = useUser();

  const methods = useForm<CreateMessageFormFields>({
    defaultValues: {
      messageRequester: email ?? '',
      messageTicketId: '#1001',
    },
  });

  const handleSubmit = (data: CreateMessageFormFields) => {
    console.log(data);
  };

  return (
    <>
      {!isEditorVisible && <Loader isLoading />}
      <Form
        methods={methods}
        onSubmit={handleSubmit}
        className={clsx('grid w-full gap-4', { [className]: true, ['hidden']: !isEditorVisible })}
        isHidden={!isEditorVisible}
      >
        <Input id="messageRequester" isInline isReadonly isRequired>
          Requester
        </Input>
        <Select id="messageSubject" options={[{ label: 'Sample subject', value: 'sample' }]} isInline isRequired>
          Subject
        </Select>
        <MessagesCreateFormAttachmentsUpload />
        <Input id="messageTicketId" isInline isReadonly isRequired>
          Ticket ID
        </Input>
        <TextEditorDynamic
          id="messageCreateTextEditor"
          className="mt-8"
          handleEditorInit={() => setIsEditorVisible(true)}
        >
          Description
        </TextEditorDynamic>
        <div className="mt-12 ml-auto">
          <Button type="submit">Send message</Button>
        </div>
      </Form>
    </>
  );
};
