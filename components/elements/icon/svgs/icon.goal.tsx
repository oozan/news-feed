import React from 'react';

import { IconElementProps } from '../icon.accountor';

import { IconSvgBase } from '@elements/icon/icon.svgBase';

export const IconGoal = ({ type, className = '' }: IconElementProps): JSX.Element => (
  <IconSvgBase type={type} viewBox="0 0 490 407.69" className={className}>
    <rect x="30.77" y="135.45" width="428.46" height="20.51" />
    <polygon points="234.54 358.51 107.5 145.98 150.84 27.25 170.12 34.28 130.12 143.84 252.15 347.99 234.54 358.51" />
    <polygon points="233.09 390.39 233.09 30.77 253.6 30.77 253.6 316.1 356.57 143.84 316.58 34.28 335.85 27.25 379.19 145.98 233.09 390.39" />
    <path d="M272,407.69H214.73L0,180.79V83.35L45.74,0h395L490,91.79V177.3Zm-30.75-61.53h4.26l183-193.36V107.28L403.89,61.54H82.16L61.54,99.12v57.17Z" />
  </IconSvgBase>
);
