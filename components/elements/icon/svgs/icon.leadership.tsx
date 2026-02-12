import React from 'react';

import { IconElementProps } from '../icon.accountor';

import { IconSvgBase } from '@elements/icon/icon.svgBase';

export const IconLeadership = ({ type, className = '' }: IconElementProps): JSX.Element => (
  <IconSvgBase type={type} viewBox="0 0 449.47 488" className={className}>
    <path d="M244,488C109.46,488,0,378.54,0,244S109.46,0,244,0A244.43,244.43,0,0,1,443.73,103.91l5.74,8.17V375.92l-5.74,8.17A244.43,244.43,0,0,1,244,488Zm0-424.83C144.29,63.17,63.17,144.29,63.17,244S144.29,424.83,244,424.83A181.13,181.13,0,0,0,386.3,355.5v-223A181.16,181.16,0,0,0,244,63.17Z" />
    <polygon points="304.69 166.67 217.28 218.3 268.34 269.36 319.97 181.96 304.69 166.67" />
    <path d="M221.89,252.11l12.64,12.65L203.64,283l18.25-30.9M217.57,218l-52.26,88.46,14.86,14.85,88.46-52.26-51.06-51Z" />
  </IconSvgBase>
);
