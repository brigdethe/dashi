import type { CheckDetailsOverviewData } from './types';
import { DeepModuleCard } from '../../DeepModulePrimitives';

export function PayrollSummarySection({
  payroll,
}: {
  payroll: CheckDetailsOverviewData['payroll'];
}) {
  return (
    <DeepModuleCard
      id="payroll-summary"
      title="Bill"
      className="overview-card--payroll"
    >
      <dl className="divide-y divide-[#D1D5DB] dark:divide-white/20">
        <div className="beacon-type-metadata grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-2.5 font-medium">
          <dt className="text-[#737373] dark:text-[#9CA3AF]">Item</dt>
          <dd className="text-right text-[#737373] dark:text-[#9CA3AF]">
            {payroll.currencyLabel}
          </dd>
        </div>
        {payroll.lines.map((line) => (
          <div key={line.id} className="beacon-type-primary-content grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-2.5">
            <dt className={line.id === 'room' ? 'font-semibold text-[#222222] dark:text-[#F3F4F6]' : 'text-[#5F6368] dark:text-[#AEB6C3]'}>
              {line.label}
            </dt>
            <dd className="text-right font-medium tabular-nums text-[#222222] dark:text-[#F3F4F6]">
              {line.value}
            </dd>
          </div>
        ))}
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-2.5 text-[#2563EB] dark:text-[#93C5FD]">
          <dt className="beacon-type-primary-content font-semibold">
            Still owes
          </dt>
          <dd className="beacon-type-primary-content text-right font-semibold tabular-nums">
            {payroll.stillOwes}
          </dd>
        </div>
      </dl>
    </DeepModuleCard>
  );
}
