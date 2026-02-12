import { IconElementProps } from '../icon.accountor';

import { IconSvgBase } from '@elements/icon/icon.svgBase';

export const IconWorkstation = ({ type, className = '' }: IconElementProps): JSX.Element => (
  <>
    <IconSvgBase type={type} viewBox="0 0 480.24 382.22" className={className}>
      <path d="M416.26,283.72H63.49V0H416.26ZM116.67,230.54h246.4V53.19H116.67Z" />
      <polygon points="480.24 382.22 0 382.22 0 308.66 71.4 238.2 108.76 276.06 55.08 329.03 425.08 329.03 371.06 276.13 408.27 238.13 480.24 308.6 480.24 382.22" />
      <rect x="175.8" y="102.49" width="129.23" height="17.73" />
      <rect x="175.8" y="138.94" width="129.23" height="17.73" />
      <rect x="175.8" y="175.69" width="129.23" height="17.73" />
    </IconSvgBase>
  </>
);
