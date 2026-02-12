import { IconElementProps } from '../icon.accountor';

import { IconSvgBase } from '@elements/icon/icon.svgBase';

export const IconSecurity = ({ type, className = '' }: IconElementProps): JSX.Element => (
  <IconSvgBase type={type} viewBox="0 0 384.6 485.13" className={className}>
    <polygon points="159.7 219.16 141.77 228.49 170.29 283.3 170.17 283.5 192.95 283.5 251.22 171.52 233.29 162.19 181.66 261.41 159.7 219.16" />
    <path d="M191.85,0,0,82V248.54C0,309.05,29.91,368.22,78.08,403l113.77,82.15L306.44,403c48.21-34.56,78.16-93.89,78.16-154.85V81.91ZM323.31,248.21c0,41.52-20.13,81.79-52.57,105l-78.89,56.44L113.94,353.3c-32.48-23.43-52.65-63.57-52.65-104.76V122.41L191.85,66.59,323.31,122.5Z" />
  </IconSvgBase>
);
