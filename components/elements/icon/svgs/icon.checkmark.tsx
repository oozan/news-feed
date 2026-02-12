import React from 'react';

import { IconElementProps } from '../icon.accountor';

import { IconSvgBase } from '@elements/icon/icon.svgBase';

export const IconCheckMark = ({ type, className = '' }: IconElementProps): JSX.Element => (
  <IconSvgBase type={type} viewBox="0 0 449.47 488" className={className}>
    <polygon points="228.65 296.32 165.4 237.76 178.88 223.21 227.92 268.61 296.03 198.61 310.25 212.45 228.65 296.32" />
    <path d="M244,488C109.46,488,0,378.54,0,244S109.46,0,244,0A244.43,244.43,0,0,1,443.73,103.91l5.74,8.17V375.92l-5.74,8.17A244.43,244.43,0,0,1,244,488Zm0-424.83C144.29,63.17,63.17,144.29,63.17,244S144.29,424.83,244,424.83A181.13,181.13,0,0,0,386.3,355.5v-223A181.16,181.16,0,0,0,244,63.17Z" />
  </IconSvgBase>
);
