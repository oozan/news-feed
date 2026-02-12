import clsx from 'clsx';
import { useRef, useEffect } from 'react';

import { DialogCloseButton } from './dialog.close.button';

interface DialogProps {
  children: React.ReactNode;
  className?: string;
  isDialogOpen?: boolean;
  setIsDialogOpen: (state: boolean) => void;
  hasCloseButton?: boolean;
  isNonCloseable?: boolean;
  onDialogClose?: () => void;
}

export const Dialog = ({
  children,
  isDialogOpen,
  setIsDialogOpen,
  className = '',
  hasCloseButton,
  isNonCloseable,
  onDialogClose = () => {},
}: DialogProps) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const ref: any = useRef(null);

  useEffect(() => {
    const current = ref.current;

    const closeModal = () => {
      setIsDialogOpen(false);
      onDialogClose();
    };

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const clickOutside = (event: any) => {
      if (event.target === current) {
        current?.close();
      }
    };

    if (isDialogOpen) {
      current?.removeAttribute?.('open');
      current?.showModal?.();
    } else {
      current?.close?.();
    }

    if (!isNonCloseable) {
      current?.addEventListener('close', closeModal);
      current?.addEventListener('click', clickOutside);
    }

    if (isNonCloseable) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      current?.addEventListener('cancel', (event: any) => {
        event.preventDefault();
      });
    }

    return () => {
      current?.removeEventListener('close', closeModal);
      current?.removeEventListener('close', clickOutside);
    };
  }, [isDialogOpen, isNonCloseable, onDialogClose, setIsDialogOpen]);

  return (
    <dialog
      className={clsx(
        'z-10 w-full max-w-screen-sm rounded-md p-0 backdrop:bg-sherpa-blue backdrop:opacity-50 max-sm:mb-[calc(78px+env(safe-area-inset-bottom))]',
        {
          [className]: true,
        }
      )}
      ref={ref}
      data-testid="dialog"
    >
      <section
        className={clsx({
          ['p-6']: true,
        })}
      >
        {hasCloseButton && (
          <section className="mb-4 flex justify-end">
            <DialogCloseButton isDialogOpen={isDialogOpen} setIsDialogOpen={setIsDialogOpen} />
          </section>
        )}
        {children}
      </section>
    </dialog>
  );
};
