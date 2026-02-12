/* eslint-disable @typescript-eslint/no-explicit-any */
import clsx from 'clsx';
import { useEffect, useMemo, useState } from 'react';

export interface Tab {
  label: string;
  id: string;
  content: React.ReactNode;
  isDisabled?: boolean;
}

interface TabsProps {
  className?: string;
  tabs: Tab[];
  activeIndex?: number;
}

export const Tabs = ({ className = '', tabs, activeIndex = 0 }: TabsProps) => {
  const [activeTab, setActiveTab] = useState(activeIndex);
  const randomId = useMemo(() => crypto.randomUUID(), []);

  useEffect(() => {
    const tabElements = document.getElementById(`tablist-${randomId}`)?.children;
    if (!tabElements) return;

    const handleNextTab = () => {
      setActiveTab((prev) => (tabs.length - 1 === prev ? 0 : prev + 1));
    };

    const handlePreviousTab = () => {
      setActiveTab((prev) => (prev === 0 ? tabs.length - 1 : prev - 1));
    };

    const handleKeydown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
      const target = event.target as HTMLElement;
      const parentElementChildren = Array.from(target.parentElement?.children ?? []);
      const firstElement = parentElementChildren[0];
      const lastElement = parentElementChildren.slice(-1)[0];
      const firstNonDisabledElement = parentElementChildren.filter((child) => !child.hasAttribute('disabled'))[0];
      const lastNonDisabledElement = parentElementChildren
        .filter((child) => !child.hasAttribute('disabled'))
        .slice(-1)[0];

      const isNextSiblingDisabled = target?.nextElementSibling?.hasAttribute('disabled');
      const isPrevioustSiblingDisabled = target?.previousElementSibling?.hasAttribute('disabled');
      const isFirstElementDisabled = firstElement?.hasAttribute('disabled');
      const isLastElementDisabled = lastElement?.hasAttribute('disabled');

      if (event.key === 'ArrowRight') {
        if (isNextSiblingDisabled) return;
        if (target === lastElement && isFirstElementDisabled) return;

        handleNextTab();
      }

      if (event.key === 'ArrowLeft') {
        if (isPrevioustSiblingDisabled) return;
        if (target === firstElement && isLastElementDisabled) return;

        handlePreviousTab();
      }

      if (event.key === 'Home') {
        if (isFirstElementDisabled) {
          setActiveTab(parentElementChildren.indexOf(firstNonDisabledElement));

          return;
        }

        setActiveTab(0);
      }

      if (event.key === 'End') {
        if (isLastElementDisabled) {
          setActiveTab(parentElementChildren.indexOf(lastNonDisabledElement));

          return;
        }

        setActiveTab(tabs.length - 1);
      }
    };

    Object.values(tabElements).forEach((tabElement) => tabElement.addEventListener('keydown', handleKeydown as any));

    return () => {
      Object.values(tabElements).forEach((tabElement) =>
        tabElement.removeEventListener('keydown', handleKeydown as any)
      );
    };
  }, [randomId, tabs, tabs.length]);

  useEffect(() => {
    const tabElement = document.getElementById(`tablist-${randomId}`)?.children.item(activeTab) as HTMLElement;
    if (!tabElement) return;

    tabElement.focus();
  }, [activeTab, randomId]);

  useEffect(() => {
    if (tabs.length - 1 < activeIndex) {
      setActiveTab(tabs.length - 1);
    }
  }, [activeIndex, tabs.length]);

  return (
    <section className={clsx('', { [className]: true })} data-testid="tabs">
      <div role={'tablist'} className="mb-8 flex gap-4 border-b border-black/10" id={`tablist-${randomId}`}>
        {tabs.map(({ id, label, isDisabled }, index) => {
          return (
            <button
              key={`tab-${id}`}
              id={`tab-${id}`}
              role="tab"
              aria-selected={activeTab === index}
              aria-controls={`tabpanel-${id}`}
              onClick={() => setActiveTab(index)}
              tabIndex={activeTab === index ? 0 : -1}
              className={clsx('relative py-4 px-2', 'focus:outline focus:outline-2 focus:outline-sherpa-blue', {
                ['text-sherpa-blue after:absolute after:left-0 after:right-0 after:-bottom-px after:h-px after:bg-sherpa-blue']:
                  activeTab === index,
                ['text-port-gore/60']: activeTab !== index,
              })}
              data-testid={activeTab === index ? 'tab-active' : 'tab'}
              disabled={isDisabled}
            >
              {label}
            </button>
          );
        })}
      </div>
      {tabs.map(({ id, content }, index) => (
        <div
          key={`tabpanel-${id}`}
          id={`tabpanel-${id}`}
          role="tabpanel"
          aria-labelledby={`tab-${id}`}
          aria-hidden={!(activeTab === index)}
          tabIndex={activeTab === index ? 0 : -1}
          className={clsx({ ['hidden']: activeTab !== index })}
          data-testid={activeTab === index ? 'tabpanel-active' : 'tabpanel'}
        >
          {content}
        </div>
      ))}
    </section>
  );
};
