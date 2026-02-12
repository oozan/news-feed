import React from 'react';

import { IconElementProps } from '../icon.accountor';

import { IconSvgBase } from '@elements/icon/icon.svgBase';

export const IconMobile = ({ type, className = '' }: IconElementProps): JSX.Element => (
  <IconSvgBase type={type} viewBox="0 0 355.6 478.15" className={className}>
    <path d="M177.8,390.49a34.7,34.7,0,1,1,34.85-34.7A34.82,34.82,0,0,1,177.8,390.49Zm0-49.56a14.86,14.86,0,1,0,15,14.86A15,15,0,0,0,177.8,340.93Z" />
    <path d="M230.87,108.62H124.73a9.92,9.92,0,0,1,0-19.84H230.87a9.92,9.92,0,0,1,0,19.84Z" />
    <path d="M299,0H56.57C25.38,0,0,25.23,0,56.23V421.91a56.47,56.47,0,0,0,56.57,56.24H299a56.47,56.47,0,0,0,56.57-56.24V56.23C355.6,25.23,330.22,0,299,0Zm8,396.13a26.18,26.18,0,0,1-26.18,26H74.77a26.18,26.18,0,0,1-26.18-26V82A26.18,26.18,0,0,1,74.77,56H280.83A26.18,26.18,0,0,1,307,82Z" />
  </IconSvgBase>
);
