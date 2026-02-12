import { IconElementProps } from '../icon.accountor';

import { IconSvgBase } from '@elements/icon/icon.svgBase';

export const IconArchive = ({ type, className = '' }: IconElementProps): JSX.Element => (
  <IconSvgBase type={type} viewBox="0 0 391.3 372.72" className={className}>
    <path d="M391.3,372.72H0V0H391.3Zm-332-59.29H332V59.29H59.29Z" />
    <path d="M252.62,185.2H138.68V125H252.62Zm-94.17-19.76h74.41V144.72H158.45Z" />
    <path d="M232.06,92.58H159.25V19.76h72.81ZM179,72.82H212.3V39.52H179Z" />
  </IconSvgBase>
);
