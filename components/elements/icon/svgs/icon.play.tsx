import { IconElementProps } from '../icon.accountor';

import { IconSvgBase } from '@elements/icon/icon.svgBase';

export const IconPlay = ({ type, className = '' }: IconElementProps): JSX.Element => (
  <IconSvgBase type={type} viewBox="0 0 460 473.06" className={className}>
    <path d="M92.53,0H0V472.36H93.62v.7l.51-.32L460,236.89Zm-.06,363.77V110L289.31,236.89Z" />
  </IconSvgBase>
);
