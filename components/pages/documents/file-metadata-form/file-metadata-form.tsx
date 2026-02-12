import clsx from 'clsx';
import { subMonths } from 'date-fns';
import { useCallback, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { Dialog } from '@blocks/dialog/dialog';
import { DialogText } from '@blocks/dialog/dialog.text';
import { Button } from '@elements/button/button';
import { Form } from '@elements/form/form';
import { Input } from '@elements/input/input';
import { Select } from '@elements/select/select';
import { Textarea } from '@elements/textarea/textarea';
import { Departments } from '@fixtures/documentsFixture';
import { useGetUploadProcessInfo } from '@hooks/documents/useGetUploadProcessInfo';
import {
  useDocumentsCancelProcessMutation,
  useDocumentsCreateProcessMutation,
  UserMetadataDto,
} from '@redux/api/generated/documentsPortalApi';

interface DocumentUploadMetadataFormFields {
  period: string;
  year: number;
  department: string;
  message: string;
}

interface FileMetadataFormProps {
  className?: string;
  onChange: (isValid: boolean, submitMetadata: () => void) => void;
}

export const FileMetadataForm = ({ className = '', onChange }: FileMetadataFormProps) => {
  const { t } = useTranslation();
  const { processId, metadata } = useGetUploadProcessInfo();
  const [hasStartedNewUploadProcess, setHasStartedNewUploadProcess] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  useEffect(() => {
    if (!processId || hasStartedNewUploadProcess) return;

    setIsDialogOpen(true);
  }, [hasStartedNewUploadProcess, processId]);

  const previousMonth = subMonths(new Date(), 1);
  const defaultPeriodValue = (previousMonth.getMonth() + 1).toString();
  const defaultYearValue = previousMonth.getFullYear();

  const methods = useForm<DocumentUploadMetadataFormFields>({
    mode: 'onBlur',
    defaultValues: {
      period: defaultPeriodValue,
      year: defaultYearValue,
    },
  });

  const {
    handleSubmit: handleRHFSubmit,
    formState: { isValid },
    reset,
  } = methods;

  const [createProcess] = useDocumentsCreateProcessMutation();
  const [cancelProcess] = useDocumentsCancelProcessMutation();

  const cancelProcessArguments = {
    processId: processId ?? '',
  };

  const handleFormSubmit = useCallback(
    async (data: DocumentUploadMetadataFormFields) => {
      setHasStartedNewUploadProcess(true);
      const { department: departmentRaw, message: messageRaw, period: periodRaw, year: yearRaw } = data;

      const uploadProcessPayload: UserMetadataDto = {
        documentType: departmentRaw,
        year: yearRaw.toString(),
        period: periodRaw,
        message: messageRaw,
        category: '',
        department: '',
      };

      await createProcess({
        userMetadataDto: uploadProcessPayload,
      }).unwrap();
    },
    [createProcess]
  );

  useEffect(() => {
    onChange(isValid, handleRHFSubmit(handleFormSubmit));
  }, [handleFormSubmit, handleRHFSubmit, isValid, onChange]);

  useEffect(() => {
    if (!metadata) return;

    const { year, documentType, message, period } = metadata;

    reset({
      department: documentType,
      year: Number(year),
      message: message ?? '',
      period,
    });
  }, [metadata, reset]);

  const departmentOptions = [
    { label: t('documents.selectDepartment'), value: '' },
    ...Object.entries(Departments).map(([key, value]) => ({ label: value, value: key.toLowerCase() })),
  ];

  const isFormDisabled = !!processId;

  const handleDialogStartNew = () => {
    cancelProcess(cancelProcessArguments);
    reset({ department: '', message: '', period: defaultPeriodValue, year: defaultYearValue });
    setHasStartedNewUploadProcess(true);
    setIsDialogOpen(false);
  };

  const handleDialogResume = () => {
    setHasStartedNewUploadProcess(false);
    setIsDialogOpen(false);
  };

  return (
    <section className={clsx('', { [className]: true })}>
      <Dialog setIsDialogOpen={setIsDialogOpen} isDialogOpen={isDialogOpen} isNonCloseable>
        <DialogText label={t('documents.dialog.title')}>{t('documents.dialog.description')}</DialogText>
        <div className="mt-6 grid grid-cols-2 gap-4">
          <Button variant="secondary" onClick={handleDialogStartNew}>
            {t('documents.dialog.startNew')}
          </Button>
          <Button onClick={handleDialogResume}>{t('common.resume')}</Button>
        </div>
      </Dialog>
      <Form methods={methods} onSubmit={handleFormSubmit}>
        <section className="mb-12 grid max-w-2xl gap-4">
          <Select id="department" options={departmentOptions} isInline isDisabled={isFormDisabled} isRequired>
            {t('documents.department')}
          </Select>
          <Textarea id="message" isInline isDisabled={isFormDisabled}>
            {t('common.description')}
          </Textarea>
          <Input id="period" isInline isDisabled={isFormDisabled}>
            {t('documents.period')}
          </Input>
          <Input id="year" type="number" isInline isDisabled={isFormDisabled}>
            {t('common.year')}
          </Input>
        </section>
      </Form>
    </section>
  );
};
