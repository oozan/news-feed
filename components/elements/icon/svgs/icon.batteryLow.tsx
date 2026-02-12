import { IconElementProps } from '../icon.accountor';

import { IconSvgBase } from '@elements/icon/icon.svgBase';

export const IconBatteryLow = ({ type, className = '' }: IconElementProps): JSX.Element => (
  <IconSvgBase type={type} viewBox="0 0 482.1 291" className={className}>
    <path d="M432.69,291H0V0H432.69ZM67.5,223.5H365.2V67.5H67.5Z" />
    <rect x="398.48" y="111.75" width="83.62" height="67.5" />
    <rect x="93.26" y="89.5" width="22.87" height="112.18" />
  </IconSvgBase>
);
