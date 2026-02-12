import { IconElementProps } from '../icon.accountor';

import { IconSvgBase } from '@elements/icon/icon.svgBase';

export const IconSweat = ({ type, className = '' }: IconElementProps): JSX.Element => (
  <IconSvgBase type={type} viewBox="0 0 333.29 486.12" className={className}>
    <path d="M179.18,486.12C80.38,486.12,0,405.74,0,306.94a179.12,179.12,0,0,1,24.14-89.78c.18-.3,2.55-4.28,3.39-5.61L157.19,0h44L333.29,215.51V398.94l-5.57,8.24A179.1,179.1,0,0,1,179.18,486.12Zm0-397.77L82.66,245.83c-.85,1.36-2.53,4.18-2.55,4.21A114.26,114.26,0,0,0,268.37,378.38V233.83Z" />
    <path d="M128.58,367.51c-1-1-25.12-25.48-25.81-57.79-.64-30.37,13.51-63,14.11-64.39L136.7,254c-.13.3-12.84,29.72-12.29,55.25.5,23.48,19.31,42.78,19.5,43Z" />
  </IconSvgBase>
);
