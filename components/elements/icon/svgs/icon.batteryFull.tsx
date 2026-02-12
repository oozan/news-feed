import { IconElementProps } from '../icon.accountor';

import { IconSvgBase } from '@elements/icon/icon.svgBase';

export const IconBatteryFull = ({ type, className = '' }: IconElementProps): JSX.Element => (
  <IconSvgBase type={type} viewBox="0 0 478.78 289" className={className}>
    <path d="M429.72,289H0V0H429.72ZM67,222H362.69V67H67Z" />
    <path d="M338.34,200.68H92.92V89.4H338.34ZM115.27,178.33H316V111.75H115.27Z" />
    <rect x="395.74" y="110.99" width="83.04" height="67.03" />
  </IconSvgBase>
);
