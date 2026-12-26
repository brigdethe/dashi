import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ROOMS_FREE_DATA,
  ROOMS_TAKEN_DATA,
} from '../../data/mockData';
import { BlockGraph } from '../charts/BlockGraph';
import { OverflowMenu } from '../common/OverflowMenu';
import { SignaturePill } from '../common/SignaturePill';

type MetricTab = 'taken' | 'free';

export interface ActivityMetricCardProps {
  compact?: boolean;
}

const TAB_CONFIG = {
  taken: {
    id: 'taken' as const,
    label: 'Taken',
    peakLabel: 'Peak',
    data: ROOMS_TAKEN_DATA,
    graphColor: 'var(--brand)',
    formatValue: (value: number) => `${Math.round(value)} ${Math.round(value) === 1 ? 'room taken' : 'rooms taken'}`,
  },
  free: {
    id: 'free' as const,
    label: 'Free',
    peakLabel: 'Peak',
    data: ROOMS_FREE_DATA,
    graphColor: 'var(--brand-lively)',
    formatValue: (value: number) => `${Math.round(value)} ${Math.round(value) === 1 ? 'room free' : 'rooms free'}`,
  },
};

export const ActivityMetricCard: React.FC<ActivityMetricCardProps> = ({ compact = false }) => {
  const [activeTab, setActiveTab] = useState<MetricTab>('taken');
  const tab = TAB_CONFIG[activeTab];
  const peakIndex = Math.max(0, tab.data.days.findIndex((day) => day.isPeak));

  return (
    <div
      className={`beacon-primary-card flex w-full flex-1 flex-col ${
        compact
          ? 'min-h-0 px-2.5 pb-2.5 pt-3.5 sm:pt-4'
          : 'min-h-[185px] justify-between p-3.5 sm:p-4'
      }`}
      id="card-activity-metric"
    >
      <div className="flex items-center justify-between gap-3">
        <h2
          className="beacon-type-card-heading beacon-text-primary"
        >
          Rooms
        </h2>
        <div className={`flex items-center ${compact ? 'gap-1' : 'gap-2'}`}>
          <div
            role="tablist"
            aria-label="Rooms by night"
            className="relative inline-flex items-center rounded-full border border-[var(--brand)]/30 bg-[#F4F4F2] p-0.5 dark:border-white/10 dark:bg-[#1F2937]"
          >
            {(Object.keys(TAB_CONFIG) as MetricTab[]).map((key) => {
              const isActive = activeTab === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(key)}
                  className={`relative z-[1] cursor-pointer rounded-full transition-colors duration-200 ${
                    compact ? 'beacon-type-metadata px-2 py-1' : 'beacon-type-compact-control px-3 py-1.5'
                  } ${
                    isActive
                      ? 'font-normal text-white'
                      : 'font-normal text-[#737373] hover:text-[#333333] dark:text-[#9CA3AF] dark:hover:text-[#F3F4F6]'
                  }`}
                >
                  {isActive ? (
                    <SignaturePill layoutId="activity-metric-filter-pill" />
                  ) : null}
                  <span className="relative z-[1]">{TAB_CONFIG[key].label}</span>
                </button>
              );
            })}
          </div>
          {!compact && <OverflowMenu cardTitle={tab.label} />}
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
          className={
            compact
              ? 'mt-1 grid min-h-0 flex-1 select-none grid-cols-[1fr_auto] grid-rows-[auto_minmax(110px,1fr)] items-end gap-x-3 gap-y-1'
              : 'mt-4 flex select-none items-end justify-between gap-3'
          }
        >
          <div className={`shrink-0 ${compact ? 'order-1' : ''}`}>
            <span
              className={`${compact ? 'beacon-type-compact-kpi' : 'text-[40px] sm:text-[46px] font-[550] leading-none tracking-[-0.05em]'} beacon-text-primary`}
            >
              {tab.data.total}
            </span>
          </div>

          <div
            className={`relative flex flex-col items-center ${compact ? 'order-3 col-span-2 h-full w-full' : ''}`}
          >
            <BlockGraph
              color={tab.graphColor}
              data={tab.data.days.map((day) => ({
                label: day.shortDay.slice(0, 2),
                value: day.count,
              }))}
              defaultIndex={peakIndex}
              formatValue={(value, day) => `${day?.label ?? ''} · ${tab.formatValue(value)}`}
              fill={compact}
              showAxes
              showLabels={false}
            />
          </div>

          <div className={`shrink-0 text-right ${compact ? 'order-2' : ''}`}>
            <div className={`${compact ? 'beacon-type-compact-metadata' : 'beacon-type-supporting'} beacon-text-secondary mb-1 leading-none`}>
              tonight
            </div>
            <div
              className={`${compact ? 'beacon-type-section-heading' : 'text-[19px] sm:text-[21px] font-[600] leading-none tracking-tight'} beacon-text-primary`}
            >
              {tab.data.outOf}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
