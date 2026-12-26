import React from 'react';
import { TopTab } from './TopTab';
import { HeaderActions } from './HeaderActions';

interface HeaderProps {
  activeTab?: string;
  onTabChange?: (tab: string) => void;
}

/**
 * Optional layout helper. Prefer composing `TopTab` and `HeaderActions`
 * separately in the page when they sit on different rows.
 */
export const Header: React.FC<HeaderProps> = ({ activeTab, onTabChange }) => {
  return (
    <div
      className="relative z-30 flex w-full items-center justify-between px-1 py-1 select-none"
      id="main-header"
    >
      <TopTab activeTab={activeTab} onTabChange={onTabChange} />
      <HeaderActions />
    </div>
  );
};
