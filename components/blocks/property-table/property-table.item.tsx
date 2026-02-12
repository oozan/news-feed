import clsx from 'clsx';

export interface PropertyItem {
  label: string;
  children: React.ReactNode;
}

interface PropertyTableItemProps extends PropertyItem {
  className?: string;
}

export const PropertyTableItem = ({ className = '', label, children }: PropertyTableItemProps) => {
  return (
    <tr className={clsx('grid grid-cols-[minmax(100px,0.5fr),1fr] gap-2 text-left', { [className]: true })}>
      <th className="font-normal text-port-gore/70">{label}</th>
      <td className={clsx('break-all text-port-gore', {})}>{children}</td>
    </tr>
  );
};
