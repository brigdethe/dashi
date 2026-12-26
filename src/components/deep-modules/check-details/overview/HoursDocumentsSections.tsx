import { ArrowRight, Download, Eye, FileText } from 'lucide-react';
import { useState } from 'react';
import { SignaturePill } from '../../../common/SignaturePill';
import type { EmployeeDocument, HoursPeriod } from './types';
import {
  IconPlaceholderAction,
  PlaceholderAction,
} from './OverviewPrimitives';
import { DeepModuleSection } from '../../DeepModulePrimitives';

const money = (amount: number) => amount.toLocaleString('en-GB', { minimumFractionDigits: 2 });

export function HoursLoggedSection({ periods }: { periods: HoursPeriod[] }) {
  const [periodId, setPeriodId] = useState(periods[0]?.id ?? '');
  const selected = periods.find((period) => period.id === periodId) ?? periods[0];
  const highest = Math.max(1, ...(selected?.days.map((day) => day.amount) ?? []));

  return (
    <DeepModuleSection
      id="hours-logged"
      title="Charges by night"
      className="overview-card--hours h-full"
      action={(
        <div
          aria-label="Which stay"
          className="overview-segmented overview-hours-period-selector"
          role="group"
        >
          {periods.map((period) => (
            <button
              key={period.id}
              type="button"
              aria-pressed={period.id === selected?.id}
              className="overview-segmented__button"
              onClick={() => setPeriodId(period.id)}
            >
              {period.id === selected?.id ? (
                <SignaturePill layoutId="overview-hours-period-pill" />
              ) : null}
              <span className="relative z-[1]">{period.label}</span>
            </button>
          ))}
        </div>
      )}
    >

      {selected ? (
        <>
          <p className="mt-4 flex items-baseline gap-1 text-[#111111] dark:text-[#F9FAFB]">
            <span className="beacon-type-supporting text-[#737373] dark:text-[#9CA3AF]">GH₵</span>
            <span className="text-2xl font-semibold tabular-nums">{money(selected.total)}</span>
          </p>
          <div
            role="img"
            aria-label={`${selected.label}: ${selected.days.map((day) => `${day.label} GH₵${money(day.amount)}`).join(', ')}`}
            className="mt-5 flex h-28 items-end gap-2 border-b border-[#D9DEE8] pb-1 dark:border-white/15"
          >
            {selected.days.map((day) => (
              <div key={day.label} className="flex min-w-0 flex-1 flex-col items-center justify-end gap-1.5">
                <span className="beacon-type-chart-label tabular-nums text-[#5F6368] dark:text-[#AEB6C3]">{day.amount}</span>
                <span
                  className="w-full max-w-6 rounded-t bg-[var(--brand-mid)] dark:bg-[var(--brand-lively)]"
                  style={{ height: `${Math.max(3, (day.amount / highest) * 64)}px` }}
                />
                <span className="beacon-type-chart-label text-[#8A8A8A] dark:text-[#9CA3AF]">{day.label}</span>
              </div>
            ))}
          </div>
          <p className="beacon-type-metadata mt-2 text-[#8A8A8A] dark:text-[#9CA3AF]">
            {selected.note}
          </p>
        </>
      ) : null}
    </DeepModuleSection>
  );
}

export function DocumentsSection({
  documents,
  overflowCount = 0,
}: {
  documents: EmployeeDocument[];
  overflowCount?: number;
}) {
  return (
    <section
      className="overview-documents-section min-w-0"
      aria-labelledby="overview-documents-title"
    >
      <div className="overview-card__header">
        <h2 id="overview-documents-title" className="overview-card__title">
          Documents
        </h2>
      </div>
      <ul className="overview-documents__list">
        {documents.map((document) => (
          <li key={document.id} className="overview-document-row">
            <span className="overview-document-file-icon" aria-hidden="true">
              <FileText className="h-[17px] w-[17px]" strokeWidth={2} aria-hidden="true" />
            </span>
            <span className="overview-document-row__details">
              <span className="overview-document-row__name">
                {document.name}.{document.extension}
              </span>
              <span className="overview-document-row__summary">
                {document.summary}
              </span>
            </span>
            <span className="overview-document-row__actions">
              <IconPlaceholderAction label={`View ${document.name}`} icon={Eye} />
              <IconPlaceholderAction label={`Download ${document.name}`} icon={Download} />
            </span>
          </li>
        ))}
      </ul>
      {overflowCount > 0 ? (
        <PlaceholderAction
          ariaLabel={`Open ${overflowCount} additional files`}
          icon={ArrowRight}
          className="overview-action--plain mt-2"
        >
          {overflowCount} more on file
        </PlaceholderAction>
      ) : null}
    </section>
  );
}
