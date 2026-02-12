import { IconElementProps } from '../icon.accountor';

import { IconSvgBase } from '@elements/icon/icon.svgBase';

export const IconSustainable = ({ type, className = '' }: IconElementProps): JSX.Element => (
  <IconSvgBase type={type} viewBox="0 0 301.54 490.35" className={className}>
    <rect x="151.96" y="75.65" width="19.69" height="331" />
    <polygon points="161.8 275.73 101.9 215.82 115.82 201.9 161.8 247.89 207.79 201.9 221.71 215.82 161.8 275.73" />
    <polygon points="161.8 349.84 101.9 289.93 115.82 276.01 161.8 322 207.79 276.01 221.71 289.93 161.8 349.84" />
    <rect x="151.96" y="437.86" width="19.69" height="52.49" />
    <path d="M162.12,439.82C72.73,439.82,0,367.1,0,277.71a162,162,0,0,1,21.84-81.23c.16-.28,2.3-3.87,3.06-5.08L142.22,0H182L301.54,195V361l-5,7.45A162,162,0,0,1,162.12,439.82Zm0-359.89L74.78,222.41c-.77,1.23-2.28,3.78-2.3,3.81A103.38,103.38,0,0,0,242.81,342.34V211.56Z" />
  </IconSvgBase>
);
