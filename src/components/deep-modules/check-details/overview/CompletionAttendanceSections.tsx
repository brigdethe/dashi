import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { AttendanceMonth, AttendanceStatus, CompletionSummary } from './types';
import {
  IconPlaceholderAction,
} from './OverviewPrimitives';
import { DeepModuleSection } from '../../DeepModulePrimitives';

export function MissingInformationSection({
  summary,
  onOpenMyDetails,
}: {
  summary: CompletionSummary;
  onOpenMyDetails?: () => void;
}) {
  return (
    <section
      className="overview-missing-section min-w-0"
      aria-labelledby="missing-information-title"
    >
      <div className="overview-card__header items-center">
        <h2 id="missing-information-title" className="overview-card__title">
          What is still missing
        </h2>
        <p className="beacon-type-metadata font-medium text-[#737373] dark:text-[#9CA3AF]">
          {summary.completed} of {summary.total} details
        </p>
      </div>
      <div className="flex items-center justify-between gap-3">
        <p className="beacon-type-supporting leading-relaxed text-[#5F6368] dark:text-[#AEB6C3]">
          {summary.explanation}
        </p>
        <button
          type="button"
          onClick={onOpenMyDetails}
          className="my-details-field__add-btn shrink-0"
          aria-label="Add missing details in the Details tab"
        >
          Add
        </button>
      </div>
      <ul
        aria-label="Missing information"
        className="overview-missing-list mt-2"
      >
        {summary.missingItems.map((item) => (
          <li
            key={item}
            className="overview-missing-list__item"
          >
            <span className="overview-missing-list__bullet" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const STATUS_LABEL: Record<AttendanceStatus, string> = {
  present: 'guest stayed',
  remote: 'booked',
  late: 'left late',
  leave: 'not for sale',
  none: 'free',
};

const STATUS_MARKER_CLASS: Record<AttendanceStatus, string> = {
  present: 'bg-[var(--brand)]',
  remote: 'bg-[var(--brand-bright)]',
  late: 'bg-[#FDE68A]',
  leave: 'bg-[var(--brand-pale)]',
  none: 'bg-transparent',
};

export function AttendanceSection({ attendance }: { attendance: AttendanceMonth }) {
  return (
    <DeepModuleSection id="attendance" title="Room 301" className="overview-card--attendance">
      <div className="overview-attendance-toolbar mb-3 flex items-center justify-between gap-3">
        <p className="beacon-type-compact-control font-medium text-[#333333] dark:text-[#E5E7EB]">{attendance.label}</p>
        <div className="flex gap-1.5">
          <IconPlaceholderAction label="Previous month" icon={ChevronLeft} />
          <IconPlaceholderAction label="Next month" icon={ChevronRight} />
        </div>
      </div>

      <div className="overview-attendance-calendar grid grid-cols-7" aria-label={`${attendance.label} calendar`} role="grid">
        {WEEKDAYS.map((weekday, index) => (
          <div
            key={`${weekday}-${index}`}
            className="beacon-type-counter overview-attendance-weekday text-center font-semibold text-[#737373] dark:text-[#9CA3AF]"
            role="columnheader"
          >
            {weekday}
          </div>
        ))}
        {Array.from({ length: attendance.startsOn }, (_, index) => (
          <span
            key={`calendar-padding-${index}`}
            className="overview-attendance-day overview-attendance-day--empty"
            aria-hidden="true"
          />
        ))}
        {attendance.days.map((day) => (
          <time
            key={day.day}
            dateTime={`${attendance.isoMonth}-${String(day.day).padStart(2, '0')}`}
            aria-label={`${attendance.label} ${day.day}: ${STATUS_LABEL[day.status]}`}
            className="beacon-type-counter overview-attendance-day flex flex-col items-center justify-between font-medium text-[#444444] dark:text-[#D1D5DB]"
            role="gridcell"
          >
            <span>{day.day}</span>
            <span
              data-attendance-status={day.status}
              className={`overview-attendance-day__marker ${STATUS_MARKER_CLASS[day.status]}`}
              aria-hidden="true"
            />
          </time>
        ))}
      </div>

      <ul className="overview-attendance-summary mt-4 grid grid-cols-2 gap-2 border-t border-[#D1D5DB] pt-3 dark:border-white/20 sm:grid-cols-4">
        {attendance.summaries.map((summary) => (
          <li key={summary.status} className="text-center">
            <span className="beacon-type-counter block font-medium text-[#737373] dark:text-[#9CA3AF]">
              {summary.label}
            </span>
            <span className={`mx-auto mt-1.5 block h-1.5 w-full max-w-16 rounded-full ${STATUS_MARKER_CLASS[summary.status]}`} />
            <span className="beacon-type-primary-content mt-1.5 block font-semibold tabular-nums text-[#222222] dark:text-[#F3F4F6]">
              {summary.count}
            </span>
          </li>
        ))}
      </ul>
    </DeepModuleSection>
  );
}
