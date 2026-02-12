import clsx from 'clsx';

import { PropertyItem, PropertyTableItem } from './property-table.item';

interface PropertyTableProps {
  className?: string;
  items: PropertyItem[];
}

export const PropertyTable = ({ className = '', items }: PropertyTableProps) => {
  return (
    <table className={clsx('inline-block w-full px-4 py-6', { [className]: true })}>
      <tbody className="inline-block w-full space-y-2">
        {items.map(({ label, children }) => (
          <PropertyTableItem key={label} label={label}>
            {children}
          </PropertyTableItem>
        ))}
      </tbody>
    </table>
  );
};
