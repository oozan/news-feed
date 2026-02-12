import { IconElementProps } from '../icon.accountor';

import { IconSvgBase } from '@elements/icon/icon.svgBase';

export const IconBatteryHalf = ({ type, className = '' }: IconElementProps): JSX.Element => (
  <IconSvgBase type={type} viewBox="0 0 478.78 289" className={className}>
    <path d="M429.72,289H0V0H429.72ZM67,222H362.69V67H67Z" />
    <path d="M235.58,200.68H92.92V89.4H235.58ZM115.27,178.33h98V111.75h-98Z" />
    <rect x="395.74" y="110.99" width="83.04" height="67.03" />
  </IconSvgBase>
);
