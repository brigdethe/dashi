import React, { useEffect, useState } from 'react';
import { SignaturePill } from './common/SignaturePill';

interface TopTabProps {
  activeTab?: string;
  onTabChange?: (tab: string) => void;
  items?: string[];
  id?: string;
  ariaLabel?: string;
  compact?: boolean;
  pillLayoutId?: string;
}

const DEFAULT_ITEMS = [
  'All',
  'Quick Access',
  'Stays',
  'Services',
  'Operations',
];

/** Sliding pill top navigation — catalog: top-tab */
export const TopTab: React.FC<TopTabProps> = ({
  activeTab = 'All',
  onTabChange,
  items = DEFAULT_ITEMS,
  id = 'top-tab',
  ariaLabel = 'Main Navigation',
  compact = false,
  pillLayoutId = 'header-nav-pill',
}) => {
  const [currentTab, setCurrentTab] = useState(activeTab);

  useEffect(() => {
    setCurrentTab(activeTab);
  }, [activeTab]);

  const handleTabClick = (tab: string) => {
    setCurrentTab(tab);
    onTabChange?.(tab);
  };

  return (
    <nav
      className={`dashboard-tabs relative hidden ${compact ? 'w-fit justify-start' : 'w-full justify-between'} md:flex items-center gap-1 rounded-full bg-[#EEF1F6] p-1 dark:bg-[#1F2937]`}
      aria-label={ariaLabel}
      id={id}
    >
      {items.map((item) => {
        const isActive = currentTab === item;
        return (
          <button
            key={item}
            type="button"
            onClick={() => handleTabClick(item)}
            id={`nav-item-${item.toLowerCase().replace(/\s+/g, '-')}`}
            aria-current={isActive ? 'page' : undefined}
            className={`beacon-type-navigation relative z-[1] cursor-pointer whitespace-nowrap rounded-full px-3.5 py-1.5 transition-colors duration-200 ${
              isActive
                ? 'text-white font-medium'
                : 'text-[#505050] hover:text-[#111111] font-normal dark:text-[#9CA3AF] dark:hover:text-[#F3F4F6]'
            }`}
          >
            {isActive ? <SignaturePill layoutId={pillLayoutId} /> : null}
            <span className="relative z-[1]">{item}</span>
          </button>
        );
      })}
    </nav>
  );
};
