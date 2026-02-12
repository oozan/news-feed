import clsx from 'clsx';
import { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';

import { Heading } from '@elements/heading/heading';
import { Icon, IconName } from '@elements/icon/icon';
import { removeToastMessage } from '@redux/reducer/notifications.reducer';

export enum ToastMessageTypes {
  ERROR,
  SUCCESS,
  WARNING,
}

export interface ToastMessage {
  type: ToastMessageTypes;
  message: string;
  additionalInformation?: string[];
  id?: string;
}

interface ToastProps extends ToastMessage {
  className?: string;
}

export const Toast = ({ className = '', additionalInformation, message, type, id }: ToastProps) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const toastStyles = clsx({
    ['bg-pippin text-sangria']: type === ToastMessageTypes.ERROR,
    ['bg-peal-lusta text-sherpa-blue']: type === ToastMessageTypes.WARNING,
    ['bg-sherpa-blue text-white']: type === ToastMessageTypes.SUCCESS,
  });

  const toastIcon = (toastType: ToastMessageTypes) => {
    switch (toastType) {
      case ToastMessageTypes.ERROR:
        return IconName.exclamation;
      case ToastMessageTypes.WARNING:
        return IconName.bell;
      case ToastMessageTypes.SUCCESS:
        return IconName.check;
    }
  };

  const handleRemove = useCallback(() => {
    dispatch(removeToastMessage(id));
  }, [dispatch, id]);

  return (
    <div
      className={clsx('grid grid-cols-[auto,1fr,auto] items-start gap-x-4 p-4', {
        [className]: true,
        [toastStyles]: true,
      })}
      role="status"
      data-testid="toast-item"
      data-toast-type={type}
    >
      <Icon icon={toastIcon(type)} className="h-6 w-6 fill-current" />
      <Heading style="h6">{message}</Heading>
      {additionalInformation && (
        <ul className="col-[2] mt-2 list-disc pl-5 pb-2 text-[0.875rem]">
          {additionalInformation.map((information) => (
            <li key={information}>{information}</li>
          ))}
        </ul>
      )}
      {id && (
        <button
          className="col-[3] row-span-full inline-flex items-center justify-center"
          onClick={handleRemove}
          data-testid="toast-remove"
        >
          <Icon icon={IconName.plus} className="h-6 w-6 rotate-45 fill-current" />
          <span className="sr-only">{t('common.toast.close')}</span>
        </button>
      )}
    </div>
  );
};
