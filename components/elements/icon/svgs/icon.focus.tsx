import React from 'react';

import { IconElementProps } from '../icon.accountor';

import { IconSvgBase } from '@elements/icon/icon.svgBase';

export const IconFocus = ({ type, className = '' }: IconElementProps): JSX.Element => (
  <IconSvgBase type={type} viewBox="0 0 451.47 485.09" className={className}>
    <path d="M266.23,440c-121.3,0-220-98.68-220-220S144.93,0,266.23,0A220.33,220.33,0,0,1,446.29,93.68l5.18,7.37V338.91l-5.18,7.36A220.32,220.32,0,0,1,266.23,440Zm0-383c-89.9,0-163,73.14-163,163s73.13,163,163,163a163.32,163.32,0,0,0,128.29-62.5v-201A163.32,163.32,0,0,0,266.23,57Z" />
    <rect x="208.7" y="210.49" width="112.82" height="18.98" />
    <rect x="255.62" y="163.57" width="18.98" height="112.82" />
    <rect x="-2.83" y="381.03" width="156.84" height="56.95" transform="translate(-267.41 173.37) rotate(-45)" />
  </IconSvgBase>
);
