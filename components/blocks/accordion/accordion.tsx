import clsx from 'clsx';
import { useState } from 'react';

import { Heading } from '@elements/heading/heading';
import { Icon, IconName } from '@elements/icon/icon';

interface AccordionProps {
  className?: string;
  children: React.ReactNode;
  label: string;
  id: string;
  variant?: 'green' | 'blue';
}

export const Accordion = ({ className = '', children, id, label, variant = 'green' }: AccordionProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const parsedToggleId = `accordion-toggle-${id}`;
  const parsedPanelId = `accordion-panel-${id}`;

  return (
    <section className={clsx('', { [className]: true })} data-testid="accordion">
      <Heading variant="h3" style="h5">
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-controls={parsedPanelId}
          aria-expanded={isOpen}
          id={parsedToggleId}
          type="button"
          data-testid="accordion-toggle"
          className={clsx('flex w-full items-center justify-between px-2 py-1', {
            ['bg-mystic']: variant === 'green',
            ['bg-link-water']: variant === 'blue',
          })}
        >
          {label}
          <Icon icon={isOpen ? IconName.chevronDown : IconName.chevronRight} className="h-4 w-4 fill-black/75" />
        </button>
      </Heading>
      <section
        aria-hidden={!isOpen}
        aria-labelledby={parsedToggleId}
        id={parsedPanelId}
        data-testid="accordion-panel"
        className={clsx({ ['hidden']: !isOpen })}
      >
        {children}
      </section>
    </section>
  );
};
