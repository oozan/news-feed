import { IconElementProps } from '../icon.accountor';

import { IconSvgBase } from '@elements/icon/icon.svgBase';

export const IconCalendar = ({ type, className = '' }: IconElementProps): JSX.Element => (
  <IconSvgBase type={type} viewBox="0 0 392.26 412.38" className={className}>
    <path d="M302.64,32.82V0H242V32.82H150.28V0H89.62V32.82H0V412.38H392.26V32.82ZM259.7,17.38h25.81V79.83H259.7Zm-152.77,0h25.81V79.83H106.93Zm3.46,342.13H54.19V303.32h56.2Zm0-75.44H54.19v-56.2h56.2Zm0-75.89H54.19V152h56.2Zm75.83,151.55H130v-56.2h56.2Zm0-75.45H130v-56.2h56.2Zm0-75.89H130V152.2h56.2ZM262,359.73h-56.2v-56.2H262Zm0-75.45h-56.2v-56.2H262Zm0-75.89h-56.2V152.2H262Zm75.82,151.34h-56.2v-56.2h56.2Zm0-75.45h-56.2v-56.2h56.2Zm0-75.89h-56.2V152.2h56.2Z" />
  </IconSvgBase>
);
