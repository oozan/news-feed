import clsx from 'clsx';

import { Message } from './messages-list';

import { Heading } from '@elements/heading/heading';
import { Paragraph } from '@elements/paragraph/paragraph';

interface MessagesListItemProps extends Message {
  className?: string;
  onClick?: (number: number) => void;
}

export const MessagesListItem = ({
  className = '',
  from,
  subject,
  date,
  id,
  ticketNumber,
  status,
  assignedTo,
  onClick = () => {},
}: MessagesListItemProps) => {
  const handleClick = () => {
    onClick(id);
  };

  return (
    <tr
      className={clsx(
        'group relative -mx-4 grid grid-cols-[auto,1fr,auto] gap-x-4 px-4 pt-4 pb-6 focus-within:outline hover:bg-cold-turkey max-lg:grid-rows-[repeat(5,auto)] lg:mx-0 lg:grid-cols-[auto,190px,1fr,125px] lg:grid-rows-[auto,auto] lg:gap-x-6 lg:py-4 lg:px-2',
        {
          [className]: true,
        }
      )}
    >
      <td className="row-span-full inline-flex lg:gap-4">
        <span className="inline-block h-6 w-6 rounded-md bg-alto lg:hidden" />
        <input type="checkbox" className="relative z-10 hidden h-6 w-6 lg:inline-block" />
        <span className="hidden h-6 w-6 bg-black lg:inline-block"></span>
      </td>
      <td className="max-lg:leading-none">
        <button className="text-left focus:outline-none" onClick={handleClick}>
          <span className="absolute inset-0 lg:right-[125px]" aria-hidden="true" />
          <Heading variant="h3" style="h6" className="text-[1.125rem] max-lg:font-bold">{`#${ticketNumber}`}</Heading>
        </button>
      </td>
      <td className="mt-3 max-lg:leading-[1.5] lg:mt-0 lg:truncate">
        <Paragraph className="text-[1.125rem] lg:truncate">{subject}</Paragraph>
      </td>
      <td className="max-lg:mt-1">
        <a href="#" className="relative -m-2 break-all p-2 hover:underline">
          {from}
        </a>
      </td>
      <td className="max-lg:col-[3] max-lg:row-span-full max-lg:row-start-1 lg:truncate">
        <time>{date}</time>
      </td>
      <td className="inline-flex items-center justify-between max-lg:col-span-full max-lg:col-start-2 max-lg:mt-4 max-lg:gap-4 lg:col-[4] lg:row-span-full lg:inline-flex lg:h-full lg:flex-col lg:items-end lg:justify-center lg:gap-0.5">
        <span className="inline-flex items-center justify-center rounded-full bg-silver-chalice px-4 py-1">
          {status}
        </span>
        <span className="inline-block truncate">{assignedTo}</span>
      </td>
    </tr>
  );
};
