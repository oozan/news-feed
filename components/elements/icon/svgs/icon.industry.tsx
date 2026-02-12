import React from 'react';

import { IconElementProps } from '../icon.accountor';

import { IconSvgBase } from '@elements/icon/icon.svgBase';

export const IconIndustry = ({ type, className = '' }: IconElementProps): JSX.Element => (
  <IconSvgBase type={type} viewBox="0 0 441.14 424.36" className={className}>
    <path d="M129.53,2.15H59.68l-25.2,194.6H0V424.06H335.38V196.75H148.49ZM115.89,66.78H71.32l1.62-12.5h41.73ZM111.52,22l1.22,12.45H75.51L77.12,22ZM68.75,86.62h49.07l10.73,110.13H54.49ZM278.69,367.37h-222V253.44h222Z" />
    <rect x="90.67" y="282.55" width="156.41" height="19.84" />
    <rect x="274.47" y="82.59" width="83.66" height="19.84" />
    <rect x="274.47" y="128.33" width="83.66" height="19.84" />
    <polygon points="191.47 0 191.47 176.67 248.16 176.67 248.16 56.69 384.45 56.69 384.45 424.36 441.14 424.36 441.14 0 191.47 0" />
  </IconSvgBase>
);
