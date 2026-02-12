import React from 'react';

import { IconElementProps } from '../icon.accountor';

import { IconSvgBase } from '@elements/icon/icon.svgBase';

export const IconOpenLetter = ({ type, className = '' }: IconElementProps): JSX.Element => (
  <IconSvgBase type={type} viewBox="0 0 450.1 478.61" className={className}>
    <polygon points="227.5 303.65 2.09 184.98 15.02 166.78 227.22 276.07 436.13 166.08 449.43 184.01 227.5 303.65" />
    <path d="M450.1,478.61H0V169.88L225.19,0,450.1,161.78ZM67.34,411.28H382.76V200.93L226,81.22,67.34,200.93Z" />
  </IconSvgBase>
);
