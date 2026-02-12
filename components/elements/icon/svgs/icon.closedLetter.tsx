import React from 'react';

import { IconElementProps } from '../icon.accountor';

import { IconSvgBase } from '@elements/icon/icon.svgBase';

export const IconClosedLetter = ({ type, className = '' }: IconElementProps): JSX.Element => (
  <IconSvgBase type={type} viewBox="0 0 477.88 369" className={className}>
    <polygon points="240.8 238.77 0 87.88 13.81 68.44 240.5 209.3 463.68 67.68 477.88 86.84 240.8 238.77" />
    <path d="M477.61,369H.08V0H477.61ZM406.46,72.35H71.23v225.5H406.46Z" />
  </IconSvgBase>
);
