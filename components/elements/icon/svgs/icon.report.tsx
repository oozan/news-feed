import { IconElementProps } from '../icon.accountor';

import { IconSvgBase } from '@elements/icon/icon.svgBase';

export const IconReport = ({ type, className = '' }: IconElementProps): JSX.Element => (
  <IconSvgBase type={type} viewBox="0 0 361 481.36" className={className}>
    <path d="M360.6,100.27H260.73L261.14,0H0V481.36H361ZM60.52,420.84V60.48H200.65l-.4,100.27h99.86l.41,260.05h-240Z" />
    <rect x="89.84" y="201.91" width="177" height="20.05" />
    <rect x="89.84" y="253.86" width="177" height="20.05" />
    <rect x="89.84" y="305.81" width="177" height="20.05" />
    <rect x="89.84" y="357.73" width="177" height="20.05" />
  </IconSvgBase>
);
