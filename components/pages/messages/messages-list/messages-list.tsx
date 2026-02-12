import clsx from 'clsx';
import { useRef, useState } from 'react';

import { MessagesListItem } from './messages-list.item';

import { Drawer } from '@blocks/drawer/drawer';

interface MessagesTableProps {
  className?: string;
  data: Message[];
}

export interface Message {
  id: number;
  ticketNumber: number;
  from: string;
  to: string;
  subject: string;
  timestamp: string;
  date: string;
  image?: string;
  status: string;
  assignedTo: string;
}

export const MessagesList = ({ className = '', data }: MessagesTableProps) => {
  const [clickedMessageId, setClickedMessageId] = useState<number | null>(null);
  const handleClick = (id: number) => setClickedMessageId((current) => (current === id ? null : id));
  const tableBodyRef = useRef(null);

  return (
    <>
      <table className="w-full table-auto">
        <tbody className={clsx('divide-y-[1px] divide-alto/50', { [className]: true })} ref={tableBodyRef}>
          {data?.map((message) => (
            <MessagesListItem {...message} key={message.id} onClick={handleClick} />
          ))}
        </tbody>
      </table>
      <Drawer
        isOpen={!!clickedMessageId}
        onClose={() => setClickedMessageId(null)}
        noBackdrop
        allowedRefs={tableBodyRef}
      >
        <h1>{clickedMessageId}</h1>
      </Drawer>
    </>
  );
};
