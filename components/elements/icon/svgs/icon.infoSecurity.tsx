import React from 'react';

import { IconElementProps } from '../icon.accountor';

import { IconSvgBase } from '@elements/icon/icon.svgBase';

export const IconInfoSecurity = ({ type, className = '' }: IconElementProps): JSX.Element => (
  <IconSvgBase type={type} viewBox="0 0 380.01 481" className={className}>
    <path d="M380,481H0V0H240.82L380,142.43ZM63.63,417.37H316.38v-249L214,63.63H63.63Z" />
    <polygon points="348.19 186.99 198.78 186.99 198.78 31.82 219.99 31.82 219.99 165.78 348.19 165.78 348.19 186.99" />
    <path d="M252.14,369.08H127.87V259.23H252.14ZM149.08,347.87h81.85V280.44H149.08Z" />
    <path d="M227.32,280.44H152.69V243.13c0-15.63,9.94-38.89,37.31-38.89s37.32,23.26,37.32,38.89ZM173.9,259.23h32.21V243.18C206,239,204.65,225.45,190,225.45S174,239,173.9,243.21Z" />
    <rect x="179.4" y="302.84" width="21.21" height="22.62" />
  </IconSvgBase>
);
