import React from 'react';

import { IconElementProps } from '../icon.accountor';

import { IconSvgBase } from '@elements/icon/icon.svgBase';

export const IconLogistics = ({ type, className = '' }: IconElementProps): JSX.Element => (
  <IconSvgBase type={type} viewBox="0 0 489.72 361.17" className={className}>
    <polygon points="439.17 183.16 275.57 183.16 275.57 56.69 41.19 56.69 41.19 0 332.26 0 332.26 126.47 439.17 126.47 439.17 183.16" />
    <rect x="19.87" y="89.57" width="179.5" height="19.84" />
    <rect y="129.25" width="182.37" height="19.84" />
    <rect x="18.87" y="168.93" width="136.5" height="19.84" />
    <path d="M139.48,361.17a71.78,71.78,0,1,1,71.78-71.78A71.86,71.86,0,0,1,139.48,361.17Zm0-95.37a23.59,23.59,0,1,0,23.59,23.59A23.62,23.62,0,0,0,139.48,265.8Z" />
    <path d="M330.86,361.17a71.78,71.78,0,1,1,71.78-71.78A71.86,71.86,0,0,1,330.86,361.17Zm0-95.37a23.59,23.59,0,1,0,23.59,23.59A23.62,23.62,0,0,0,330.86,265.8Z" />
    <path d="M403.48,22.93H307V79.62h62.47L433,199v62.41H37.92V318.1h451.8V184.84Zm-264,289.91a23.45,23.45,0,1,1,23.45-23.45A23.45,23.45,0,0,1,139.48,312.84Zm191.38,0a23.45,23.45,0,1,1,23.45-23.45A23.44,23.44,0,0,1,330.86,312.84Z" />
  </IconSvgBase>
);
