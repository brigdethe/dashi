import React from 'react';
import { LayoutGrid } from 'lucide-react';

export interface WelcomeBarProps {
  name?: string;
}

export const WelcomeBar: React.FC<WelcomeBarProps> = ({ name = 'Adwoa' }) => {
  return (
    <div
      className="dashboard-welcome flex min-w-0 items-center justify-end gap-4"
      id="welcome-bar"
    >
      <h2 className="dashboard-welcome-title beacon-type-card-heading beacon-text-primary min-w-0 text-left">
        Welcome back, {name}.
      </h2>
      <button
        type="button"
        className="beacon-type-navigation inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full bg-[#2563EB] px-4 py-2 text-white shadow-[0_1px_3px_rgba(37,99,235,0.35)] transition-colors duration-150 hover:bg-[#1D4ED8]"
      >
        <LayoutGrid className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
        Open My Modules
      </button>
    </div>
  );
};
