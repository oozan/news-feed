import clsx from 'clsx';

import { Heading } from '@elements/heading/heading';
import { Paragraph } from '@elements/paragraph/paragraph';

interface DialogTextProps {
  children?: React.ReactNode;
  className?: string;
  label: string;
}

export const DialogText = ({ children, className = '', label }: DialogTextProps) => {
  return (
    <section className={clsx('grid', { [className]: true })}>
      <Heading style="h4">{label}</Heading>
      {children && <Paragraph className="mt-2">{children}</Paragraph>}
    </section>
  );
};
