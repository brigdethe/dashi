import React from 'react';
import { RETENTION_DATA, RETENTION_STAIRS } from '../../data/mockData';
import { BlockGraph } from '../charts/BlockGraph';
import { OverflowMenu } from '../common/OverflowMenu';

export const RetentionCard: React.FC = () => {
  const defaultIndex = Math.max(
    0,
    RETENTION_DATA.findIndex((month) => month.isPeak)
  );

  return (
    <div
      className="flex min-h-[185px] w-full flex-1 flex-col justify-between rounded-[24px] border border-[var(--brand)]/25 bg-white p-3.5 shadow-[0_8px_28px_-6px_rgba(15,23,42,0.12),0_2px_8px_rgba(15,23,42,0.04)] sm:p-4"
      id="card-retention"
    >
      <div className="mb-0.5 flex items-center justify-between">
        <h2 className="text-[20px] font-[550] leading-none tracking-[-0.03em] text-[#111111] sm:text-[22px]">
          Retention
        </h2>
        <OverflowMenu cardTitle="Retention" />
      </div>

      <div className="relative my-auto w-full pb-1">
        <BlockGraph
          color="#FF1E76"
          data={RETENTION_DATA.map((month) => ({
            label: month.month,
            value: month.value,
          }))}
          defaultIndex={defaultIndex}
          domain={[10, 50]}
          formatValue={(value) => `${Math.round(value)}%`}
          points={RETENTION_STAIRS}
        />
      </div>
    </div>
  );
};
