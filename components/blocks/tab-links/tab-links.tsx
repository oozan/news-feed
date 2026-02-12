import clsx from 'clsx';

import { Link } from '@elements/link/link';

export interface TabLink {
  title: string;
  url: string;
}

interface TabLinksProps {
  className?: string;
  tabLinks: TabLink[];
  testId?: string;
}

export const TabLinks = ({ className = '', tabLinks, testId }: TabLinksProps) => {
  return (
    <nav className={clsx('', { [className]: true })} data-testid={testId}>
      <ul className={clsx('flex flex-wrap')}>
        {tabLinks.map(({ title, url }) => (
          <li
            key={url}
            className="relative after:absolute after:right-0 after:top-1/2 after:h-6 after:w-[2px] after:-translate-y-1/2 after:translate-x-1/2 after:bg-alto last:after:hidden"
          >
            <Link
              url={url}
              className="relative inline-block py-2 px-4 text-[1.125rem] hover:underline"
              activeClassName="underline font-bold"
            >
              {title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};
