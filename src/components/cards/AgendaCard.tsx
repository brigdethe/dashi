import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BedDouble,
  ChevronRight,
  Clock,
  LogIn,
  LogOut,
  Smartphone,
  Wallet,
  type LucideIcon,
} from 'lucide-react';
import { SignaturePill } from '../common/SignaturePill';

export type AgendaTab = 'upcoming' | 'updates';

export interface AgendaRow {
  id: string;
  title: string;
  note: string;
  /** Optional trailing meta (e.g. date). */
  meta?: string;
  icon: LucideIcon;
}

export interface AgendaCardProps {
  className?: string;
  title?: string;
  /** Override badge count. Defaults to the updates that need somebody to act. */
  count?: number;
  upcoming?: AgendaRow[];
  updates?: AgendaRow[];
}

const TABS: { id: AgendaTab; label: string }[] = [
  { id: 'updates', label: 'Now' },
  { id: 'upcoming', label: 'Upcoming' },
];

const DEFAULT_UPCOMING: AgendaRow[] = [
  {
    id: 'kwame-leaves',
    title: 'Kwame Boakye leaves',
    note: 'Room 102. Still owes GH₵350.00.',
    meta: '26 Dec',
    icon: LogOut,
  },
  {
    id: 'ama-arrives',
    title: 'Ama Konadu arrives',
    note: 'Room 203, 2 nights.',
    meta: '26 Dec',
    icon: LogIn,
  },
  {
    id: 'kwabena-arrives',
    title: 'Kwabena Darkwa arrives',
    note: 'Room 304 is still out of service.',
    meta: '27 Dec',
    icon: LogIn,
  },
];

/** Alerts that need somebody to act. The bell in the header lists the same ones. */
export const DEFAULT_UPDATES: AgendaRow[] = [
  {
    id: 'online-booking',
    title: 'Ama Konadu, room 201',
    note: 'GH₵190.00 MoMo payment to check.',
    icon: Smartphone,
  },
  {
    id: 'late-check-out',
    title: 'Akua Agyeman, room 103',
    note: '7 hours past check-out.',
    icon: Clock,
  },
  {
    id: 'till-count',
    title: 'Last till count',
    note: 'GH₵20.00 short.',
    icon: Wallet,
  },
  {
    id: 'room-101',
    title: 'Room 101',
    note: 'Needs cleaning. Abena Owusu arrives today.',
    icon: BedDouble,
  },
];

function AlertRow({ item }: { item: AgendaRow }) {
  const Icon = item.icon;

  return (
    <button
      type="button"
      className="flex w-full min-w-0 items-center gap-2.5 rounded-[14px] px-2.5 py-2.5 text-left transition-colors duration-150 cursor-pointer hover:bg-[var(--brand)]/10 active:bg-[var(--brand)]/15 dark:hover:bg-[var(--brand)]/20"
    >
      <Icon
        className="h-[17px] w-[17px] shrink-0 text-[#444444] dark:text-[#D1D5DB]"
        strokeWidth={2}
        aria-hidden="true"
      />
      <span className="min-w-0 flex-1 overflow-hidden">
        <span className="beacon-type-primary-content beacon-text-primary block tracking-[-0.01em] leading-snug">
          {item.title}
        </span>
        <span className="beacon-type-supporting beacon-text-secondary mt-0.5 block leading-snug">
          {item.note}
        </span>
      </span>
      {item.meta ? (
        <span className="beacon-type-compact-control beacon-text-secondary shrink-0 tabular-nums">
          {item.meta}
        </span>
      ) : null}
      <ChevronRight
        className="h-[17px] w-[17px] shrink-0 text-[#444444] dark:text-[#D1D5DB]"
        strokeWidth={2}
        aria-hidden="true"
      />
    </button>
  );
}

function AlertList({
  label,
  items,
  empty,
}: {
  label: string;
  items: AgendaRow[];
  empty: string;
}) {
  if (items.length === 0) {
    return (
      <p className="beacon-type-navigation beacon-text-secondary leading-snug">
        {empty}
      </p>
    );
  }

  return (
    <ul
      className="thin-scrollbar flex min-h-0 flex-1 flex-col overflow-y-auto"
      aria-label={label}
    >
      {items.map((item, index) => (
        <li
          key={item.id}
          className={
            index > 0
              ? 'border-t border-[var(--brand)]/12 dark:border-white/10'
              : undefined
          }
        >
          <AlertRow item={item} />
        </li>
      ))}
    </ul>
  );
}

/** Alerts rail — catalog: alerts tab. Now / Upcoming with SignaturePill filter. */
export const AgendaCard: React.FC<AgendaCardProps> = ({
  className = '',
  title = 'Alerts',
  count,
  upcoming = DEFAULT_UPCOMING,
  updates = DEFAULT_UPDATES,
}) => {
  const [activeTab, setActiveTab] = useState<AgendaTab>('updates');
  const badgeCount = count ?? updates.length;

  const panel =
    activeTab === 'updates' ? (
      <AlertList
        label="Now"
        items={updates}
        empty="All clear."
      />
    ) : (
      <AlertList
        label="Upcoming"
        items={upcoming}
        empty="Nothing coming up right now."
      />
    );

  return (
    <aside
      className={`beacon-primary-card dashboard-agenda-card flex h-full min-h-0 w-full flex-col overflow-hidden ${className}`.trim()}
      id="card-agenda"
      aria-label={`${title}, ${badgeCount}`}
    >
      <div className="flex shrink-0 items-start justify-between gap-3">
        <div className="relative w-fit pr-3 pt-1">
          <h2 className="beacon-type-card-heading beacon-text-primary">
            {title}
          </h2>
          <span className="beacon-type-counter absolute -right-0.5 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#DC2626] px-1 tabular-nums text-white shadow-[0_1px_3px_rgba(220,38,38,0.35)]">
            {badgeCount}
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Alert filters"
          className="relative inline-flex max-w-full shrink-0 items-center overflow-x-auto rounded-full border border-[var(--brand)]/30 bg-[#F4F4F2] p-0.5 dark:border-white/10 dark:bg-[#1F2937]"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`beacon-type-compact-control relative z-[1] cursor-pointer whitespace-nowrap rounded-full px-3 py-1.5 transition-colors duration-200 ${
                  isActive
                    ? 'text-white'
                    : 'text-[#737373] hover:text-[#333333] dark:text-[#9CA3AF] dark:hover:text-[#F3F4F6]'
                }`}
              >
                {isActive ? (
                  <SignaturePill layoutId="agenda-alert-filter-pill" />
                ) : null}
                <span className="relative z-[1]">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={activeTab}
          role="tabpanel"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 flex min-h-0 flex-1 flex-col"
        >
          {panel}
        </motion.div>
      </AnimatePresence>
    </aside>
  );
};
