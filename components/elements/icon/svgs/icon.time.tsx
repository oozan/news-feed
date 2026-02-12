import { IconElementProps } from '../icon.accountor';

import { IconSvgBase } from '@elements/icon/icon.svgBase';

export const IconTime = ({ type, className = '' }: IconElementProps): JSX.Element => (
  <IconSvgBase type={type} viewBox="0 0 382 482.81" className={className}>
    <path d="M221,76.81V60.36h40.25V0H160.68V60.36h40.25V76.08C89.74,77.42,0,167.9,0,279.41c0,112.32,91.08,203.4,203.4,203.4a203.33,203.33,0,0,0,178.6-106V182A203.49,203.49,0,0,0,221,76.81ZM203.4,422.9A143.46,143.46,0,1,1,321.64,198.22V360.76A143.46,143.46,0,0,1,203.4,422.9Z" />
    <polygon points="200.93 284.6 135.71 349.86 149.94 364.08 220.35 293.63 221.04 293.63 221.04 184.92 200.93 184.92 200.93 284.6" />
  </IconSvgBase>
);
