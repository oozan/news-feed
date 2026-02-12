import clsx from 'clsx';

interface ContainerProps {
  className?: string;
  testId?: string;
  children: React.ReactNode;
  variant?: 'default' | 'large';
}

export const Container = ({ className = '', children, variant = 'default', testId }: ContainerProps): JSX.Element => (
  <div
    className={clsx('mx-auto px-4 lg:pr-6', {
      [className]: true,
      ['max-w-[1440px]']: variant === 'large',
      ['max-w-[1200px]']: variant === 'default',
    })}
    data-testid={testId}
  >
    {children}
  </div>
);
