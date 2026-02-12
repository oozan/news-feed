import clsx from 'clsx';
import { useRef, useState } from 'react';

import { Action, ActionPanelItem } from './action-panel.item';

import { Icon, IconName } from '@elements/icon/icon';
import { useOnClickOutside } from '@hooks/useOnClickOutside';

interface ActionPanelProps {
  className?: string;
  children: string;
  id: string;
  actions: Action[];
}

export const ActionPanel = ({ className = '', children, id, actions }: ActionPanelProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const actionPanelToggleRef = useRef(null);
  const actionPanelRef = useRef(null);

  const closeActionPanel = () => {
    setIsOpen(false);
  };

  useOnClickOutside([actionPanelToggleRef, actionPanelRef], () => {
    closeActionPanel();
  });

  if (!actions) return null;

  return (
    <div className={clsx('', { [className]: true })} data-testid="action-panel">
      <button
        className="inline-flex h-6 w-6 items-center justify-center"
        aria-expanded={isOpen}
        aria-controls={`actionPanel_${id}`}
        onClick={() => setIsOpen(!isOpen)}
        ref={actionPanelToggleRef}
        data-testid="action-panel-button"
      >
        <span className="sr-only">{children}</span>
        <Icon className="h-3 w-3" icon={IconName.ellipsisVertical} />
      </button>
      {isOpen && (
        <div
          className={clsx('absolute right-0 z-50 whitespace-nowrap rounded bg-alabaster py-1 px-2 text-left shadow-lg')}
          id={`actionPanel_${id}`}
          ref={actionPanelRef}
          data-testid="action-panel-actions"
        >
          <ul>
            {actions?.map((action) => (
              <li key={action.children}>
                <ActionPanelItem {...action} closeActionPanel={closeActionPanel} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
