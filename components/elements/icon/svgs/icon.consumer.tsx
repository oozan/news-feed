import React from 'react';

import { IconElementProps } from '../icon.accountor';

import { IconSvgBase } from '@elements/icon/icon.svgBase';

export const IconConsumer = ({ type, className = '' }: IconElementProps): JSX.Element => (
  <IconSvgBase type={type} viewBox="0 0 448.91 367.27" className={className}>
    <path d="M150,367.27a54.92,54.92,0,1,1,54.92-54.92A55,55,0,0,1,150,367.27Zm0-90a35.08,35.08,0,1,0,35.08,35.08A35.12,35.12,0,0,0,150,277.27Z" />
    <path d="M364,367.27a54.92,54.92,0,1,1,54.92-54.92A55,55,0,0,1,364,367.27Zm0-90a35.08,35.08,0,1,0,35.08,35.08A35.12,35.12,0,0,0,364,277.27Z" />
    <path d="M149.81,277.46a34.89,34.89,0,0,1,34.88,34.89,35.77,35.77,0,0,1-.58,6.34H329.57a34.88,34.88,0,0,1,51.22-36.85L448.91,61H124.24L104.68,0H0V56.69H63.32l71.82,224A34.72,34.72,0,0,1,149.81,277.46ZM372.09,117.69,327.58,262H188.68L142.41,117.69Z" />
  </IconSvgBase>
);
