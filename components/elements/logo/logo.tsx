import clsx from 'clsx';

interface LogoProps {
  className?: string;
  testId?: string;
  isCondensed?: boolean;
}

export const Logo = ({ className = '', testId, isCondensed }: LogoProps): JSX.Element => {
  const svgAttributes = {
    className: clsx({ [className]: true }),
    ['aria-hidden']: true,
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
  };

  if (isCondensed) {
    return (
      <svg viewBox="0 0 56 56" data-testid={testId ?? 'logo-condensed'} {...svgAttributes}>
        <rect x="2" y="2" width="52" height="52" rx="12" stroke="currentColor" strokeWidth="4" />
        <path d="M14 40V16H22.5L33 30.5V16H42V40H33.5L23 25.5V40H14Z" fill="currentColor" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 360 64" data-testid={testId ?? 'logo'} {...svgAttributes}>
      <rect x="1" y="1" width="358" height="62" rx="14" stroke="currentColor" strokeWidth="2" />
      <path d="M18 48V16H27L40 34V16H49V48H40L27 30V48H18Z" fill="currentColor" />
      <text x="66" y="42" fill="currentColor" fontSize="30" fontWeight="700" letterSpacing="0.4">
        news-feed
      </text>
    </svg>
  );
};
