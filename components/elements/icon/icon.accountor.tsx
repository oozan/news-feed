import clsx from 'clsx';

import { IconAnalytics } from '@elements/icon/svgs/icon.analytics';
import { IconArchive } from '@elements/icon/svgs/icon.archive';
import { IconBatteryFull } from '@elements/icon/svgs/icon.batteryFull';
import { IconBatteryHalf } from '@elements/icon/svgs/icon.batteryHalf';
import { IconBatteryLow } from '@elements/icon/svgs/icon.batteryLow';
import { IconBigTeam } from '@elements/icon/svgs/icon.bigTeam';
import { IconBuildingsCity } from '@elements/icon/svgs/icon.buildingsCity';
import { IconCalendar } from '@elements/icon/svgs/icon.calendar';
import { IconCheckMark } from '@elements/icon/svgs/icon.checkmark';
import { IconClosedLetter } from '@elements/icon/svgs/icon.closedLetter';
import { IconCloud } from '@elements/icon/svgs/icon.cloud';
import { IconConsultant } from '@elements/icon/svgs/icon.consultant';
import { IconConsumer } from '@elements/icon/svgs/icon.consumer';
import { IconDiscussion } from '@elements/icon/svgs/icon.discussion';
import { IconEmail } from '@elements/icon/svgs/icon.email';
import { IconFocus } from '@elements/icon/svgs/icon.focus';
import { IconGoal } from '@elements/icon/svgs/icon.goal';
import { IconHealthCare } from '@elements/icon/svgs/icon.healthCare';
import { IconHeartPassion } from '@elements/icon/svgs/icon.heartPassion';
import { IconHighQuality } from '@elements/icon/svgs/icon.highQuality';
import { IconIndustry } from '@elements/icon/svgs/icon.industry';
import { IconInfoSecurity } from '@elements/icon/svgs/icon.infoSecurity';
import { IconIntegration } from '@elements/icon/svgs/icon.integration';
import { IconLeadership } from '@elements/icon/svgs/icon.leadership';
import { IconLegal } from '@elements/icon/svgs/icon.legal';
import { IconLogistics } from '@elements/icon/svgs/icon.logistics';
import { IconLowEnergyNega } from '@elements/icon/svgs/icon.lowEnergyNega';
import { IconMeeting } from '@elements/icon/svgs/icon.meeting';
import { IconMobile } from '@elements/icon/svgs/icon.mobile';
import { IconNetwork } from '@elements/icon/svgs/icon.network';
import { IconNetworkMeeting } from '@elements/icon/svgs/icon.networkMeeting';
import { IconOpenLetter } from '@elements/icon/svgs/icon.openLetter';
import { IconPayment } from '@elements/icon/svgs/icon.payment';
import { IconPaymentEur } from '@elements/icon/svgs/icon.paymentEur';
import { IconPlay } from '@elements/icon/svgs/icon.play';
import { IconReport } from '@elements/icon/svgs/icon.report';
import { IconRoboticsAI } from '@elements/icon/svgs/icon.roboticsAI';
import { IconSecurity } from '@elements/icon/svgs/icon.security';
import { IconServiceDesk } from '@elements/icon/svgs/icon.serviceDesk';
import { IconSustainable } from '@elements/icon/svgs/icon.sustainable';
import { IconSweat } from '@elements/icon/svgs/icon.sweat';
import { IconTeam } from '@elements/icon/svgs/icon.team';
import { IconTelephone } from '@elements/icon/svgs/icon.telephone';
import { IconThinking } from '@elements/icon/svgs/icon.thinking';
import { IconTime } from '@elements/icon/svgs/icon.time';
import { IconTravel } from '@elements/icon/svgs/icon.travel';
import { IconUpdate } from '@elements/icon/svgs/icon.update';
import { IconUpload } from '@elements/icon/svgs/icon.upload';
import { IconWorkstation } from '@elements/icon/svgs/icon.workstation';

export enum IconNameAccountor {
  analytics = 'analytics',
  calendar = 'calendar',
  archive = 'archive',
  batteryFull = 'battery-full',
  batteryHalf = 'battery-half',
  batteryLow = 'battery-low',
  bigTeam = 'big-team',
  buildingsCity = 'buildings-city',
  checkmark = 'checkmark',
  closedLetter = 'closed-letter',
  cloud = 'cloud',
  consultant = 'consultant',
  consumer = 'consumer',
  discussion = 'discussion',
  email = 'email',
  focus = 'focus',
  goal = 'goal',
  healthCare = 'health-care',
  heartPassion = 'heart-passion',
  highQuality = 'high-quality',
  industry = 'industry',
  infoSecurity = 'info-security',
  integration = 'integration',
  leadership = 'leadership',
  legal = 'legal',
  logistics = 'logistics',
  lowEnergyNega = 'low-energy-nega',
  meeting = 'meeting',
  mobile = 'mobile',
  networkMeeting = 'network-meeting',
  network = 'network',
  openLetter = 'open-letter',
  payment = 'payment',
  paymentEur = 'payment-eur',
  play = 'play',
  report = 'report',
  roboticsAI = 'robotics-ai',
  security = 'security',
  serviceDesk = 'service-desk',
  sustainable = 'sustainable',
  sweat = 'sweat',
  team = 'team',
  telephone = 'telephone',
  thinking = 'thinking',
  time = 'time',
  travel = 'travel',
  update = 'update',
  upload = 'upload',
  workstation = 'workstation',
}

export interface IconProps {
  type: IconNameAccountor;
  className?: string;
}

export interface IconElementProps {
  type: IconNameAccountor;
  className?: string;
}

export const IconAccountor = ({ type, className = '' }: IconProps): JSX.Element => {
  const iconClasses = clsx('', {
    [className]: className,
  });
  switch (type) {
    case IconNameAccountor.analytics:
      return <IconAnalytics type={type} className={iconClasses} />;

    case IconNameAccountor.archive:
      return <IconArchive type={type} className={iconClasses} />;

    case IconNameAccountor.batteryFull:
      return <IconBatteryFull type={type} className={iconClasses} />;

    case IconNameAccountor.batteryHalf:
      return <IconBatteryHalf type={type} className={iconClasses} />;

    case IconNameAccountor.batteryLow:
      return <IconBatteryLow type={type} className={iconClasses} />;

    case IconNameAccountor.bigTeam:
      return <IconBigTeam type={type} className={iconClasses} />;

    case IconNameAccountor.buildingsCity:
      return <IconBuildingsCity type={type} className={iconClasses} />;

    case IconNameAccountor.calendar:
      return <IconCalendar type={type} className={iconClasses} />;

    case IconNameAccountor.checkmark:
      return <IconCheckMark type={type} className={iconClasses} />;

    case IconNameAccountor.closedLetter:
      return <IconClosedLetter type={type} className={iconClasses} />;

    case IconNameAccountor.cloud:
      return <IconCloud type={type} className={iconClasses} />;

    case IconNameAccountor.consultant:
      return <IconConsultant type={type} className={iconClasses} />;

    case IconNameAccountor.consultant:
      return <IconConsultant type={type} className={iconClasses} />;

    case IconNameAccountor.consumer:
      return <IconConsumer type={type} className={iconClasses} />;

    case IconNameAccountor.discussion:
      return <IconDiscussion type={type} className={iconClasses} />;

    case IconNameAccountor.email:
      return <IconEmail type={type} className={iconClasses} />;

    case IconNameAccountor.focus:
      return <IconFocus type={type} className={iconClasses} />;

    case IconNameAccountor.goal:
      return <IconGoal type={type} className={iconClasses} />;

    case IconNameAccountor.healthCare:
      return <IconHealthCare type={type} className={iconClasses} />;

    case IconNameAccountor.heartPassion:
      return <IconHeartPassion type={type} className={iconClasses} />;

    case IconNameAccountor.highQuality:
      return <IconHighQuality type={type} className={iconClasses} />;

    case IconNameAccountor.industry:
      return <IconIndustry type={type} className={iconClasses} />;

    case IconNameAccountor.infoSecurity:
      return <IconInfoSecurity type={type} className={iconClasses} />;

    case IconNameAccountor.integration:
      return <IconIntegration type={type} className={iconClasses} />;

    case IconNameAccountor.leadership:
      return <IconLeadership type={type} className={iconClasses} />;

    case IconNameAccountor.legal:
      return <IconLegal type={type} className={iconClasses} />;

    case IconNameAccountor.logistics:
      return <IconLogistics type={type} className={iconClasses} />;

    case IconNameAccountor.lowEnergyNega:
      return <IconLowEnergyNega type={type} className={iconClasses} />;

    case IconNameAccountor.meeting:
      return <IconMeeting type={type} className={iconClasses} />;

    case IconNameAccountor.mobile:
      return <IconMobile type={type} className={iconClasses} />;

    case IconNameAccountor.network:
      return <IconNetwork type={type} className={iconClasses} />;

    case IconNameAccountor.networkMeeting:
      return <IconNetworkMeeting type={type} className={iconClasses} />;

    case IconNameAccountor.openLetter:
      return <IconOpenLetter type={type} className={iconClasses} />;

    case IconNameAccountor.payment:
      return <IconPayment type={type} className={iconClasses} />;

    case IconNameAccountor.paymentEur:
      return <IconPaymentEur type={type} className={iconClasses} />;

    case IconNameAccountor.play:
      return <IconPlay type={type} className={iconClasses} />;

    case IconNameAccountor.report:
      return <IconReport type={type} className={iconClasses} />;

    case IconNameAccountor.roboticsAI:
      return <IconRoboticsAI type={type} className={iconClasses} />;

    case IconNameAccountor.security:
      return <IconSecurity type={type} className={iconClasses} />;

    case IconNameAccountor.serviceDesk:
      return <IconServiceDesk type={type} className={iconClasses} />;

    case IconNameAccountor.sustainable:
      return <IconSustainable type={type} className={iconClasses} />;

    case IconNameAccountor.sweat:
      return <IconSweat type={type} className={iconClasses} />;

    case IconNameAccountor.team:
      return <IconTeam type={type} className={iconClasses} />;

    case IconNameAccountor.telephone:
      return <IconTelephone type={type} className={iconClasses} />;

    case IconNameAccountor.thinking:
      return <IconThinking type={type} className={iconClasses} />;

    case IconNameAccountor.time:
      return <IconTime type={type} className={iconClasses} />;

    case IconNameAccountor.travel:
      return <IconTravel type={type} className={iconClasses} />;

    case IconNameAccountor.update:
      return <IconUpdate type={type} className={iconClasses} />;

    case IconNameAccountor.upload:
      return <IconUpload type={type} className={iconClasses} />;

    case IconNameAccountor.workstation:
      return <IconWorkstation type={type} className={iconClasses} />;
  }
};
