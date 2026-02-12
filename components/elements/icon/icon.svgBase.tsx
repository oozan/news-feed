import { IconNameAccountor } from '@elements/icon/icon.accountor';

interface IconSvgBaseProps {
  children: React.ReactNode;
  type: IconNameAccountor;
  viewBox: string;
  className?: string;
}

export const IconSvgBase = ({ children, type, viewBox, className = '' }: IconSvgBaseProps): JSX.Element => (
  <svg
    data-testid={`icon-${type}`}
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    viewBox={viewBox}
    aria-hidden="true"
  >
    {children}
  </svg>
);
