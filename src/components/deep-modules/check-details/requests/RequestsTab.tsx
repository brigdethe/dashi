import { useState, type ReactNode } from 'react';
import { Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import { INITIAL_REQUESTS } from './requestsData';
import type { RequestChangeEntry, RequestChangeState, RequestSeverity } from './requestsTypes';
import {
  DeepModuleButton,
  DeepModuleSection,
  DeepModuleInput,
  DeepModuleLayout,
  DeepModulePane,
  DeepModuleRecordRow,
} from '../../DeepModulePrimitives';

interface RequestsTabProps {
  recordTabs?: ReactNode;
  initialRequests?: RequestChangeEntry[];
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function toneFor(state: RequestChangeState): RequestSeverity {
  if (state === 'accepted' || state === 'approved') return 'success';
  if (state === 'refused' || state === 'rejected') return 'danger';
  if (state === 'waiting' || state === 'submitted' || state === 'needs_information') {
    return 'warning';
  }
  return 'neutral';
}

function labelFor(state: RequestChangeState): string {
  const known: Record<string, string> = {
    waiting: 'To do',
    accepted: 'Done',
    refused: 'Not possible',
    replaced: 'Replaced',
    draft: 'Not sent',
    submitted: 'With staff',
    needs_information: 'More needed',
    approved: 'Done',
    rejected: 'Not possible',
    withdrawn: 'Cancelled',
    superseded: 'Replaced',
  };
  return known[state] ?? state;
}

function RequestRow({
  entry,
  onWithdraw,
}: {
  entry: RequestChangeEntry;
  onWithdraw: (id: string, reason: string) => void;
  key?: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [reason, setReason] = useState('');

  function handleWithdraw() {
    if (reason.trim().length < 3) return;
    onWithdraw(entry.id, reason.trim());
    setIsOpen(false);
    setReason('');
  }

  return (
    <DeepModuleRecordRow className="request-row">
      <div className="request-row__top">
        <div className="min-w-0">
          <h3 className="request-row__title">{entry.title}</h3>
          <p className="request-row__date">{formatDate(entry.createdAt)}</p>
        </div>
        <span className={`request-pill request-pill--${toneFor(entry.state)}`}>
          {labelFor(entry.state)}
        </span>
      </div>

      {entry.value ? (
        <p className="request-row__value">
          Guest asked for{' '}
          <span className="request-row__value-highlight">{entry.value}</span>
        </p>
      ) : null}

      <p className="request-row__outcome">{entry.outcomeDetail}</p>

      {entry.withdrawable ? (
        isOpen ? (
          <div className="request-withdraw-form">
            <DeepModuleInput
              type="text"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Why is it cancelled?"
              className="request-withdraw-input"
              aria-label="Reason for cancelling"
            />
            <DeepModuleButton
              variant="primary"
              type="button"
              disabled={reason.trim().length < 3}
              onClick={handleWithdraw}
              className="request-btn-primary"
            >
              Cancel request
            </DeepModuleButton>
            <DeepModuleButton
              variant="secondary"
              type="button"
              onClick={() => {
                setIsOpen(false);
                setReason('');
              }}
              className="request-btn-secondary"
            >
              Keep it
            </DeepModuleButton>
          </div>
        ) : (
          <DeepModuleButton
            variant="text"
            type="button"
            onClick={() => setIsOpen(true)}
            className="request-withdraw-btn"
          >
            Cancel this request
          </DeepModuleButton>
        )
      ) : null}
    </DeepModuleRecordRow>
  );
}

export function RequestsTab({
  recordTabs,
  initialRequests = INITIAL_REQUESTS,
}: RequestsTabProps) {
  const [requests, setRequests] = useState<RequestChangeEntry[]>(initialRequests);

  const pendingCount = requests.filter(
    (r) => r.state === 'waiting' || r.state === 'submitted' || r.state === 'needs_information',
  ).length;
  const acceptedCount = requests.filter(
    (r) => r.state === 'accepted' || r.state === 'approved',
  ).length;
  const withdrawnCount = requests.filter((r) => r.state === 'withdrawn').length;

  function handleWithdraw(id: string, withdrawalReason: string) {
    setRequests((prev) =>
      prev.map((r) =>
        r.id === id
          ? {
              ...r,
              state: 'withdrawn',
              withdrawable: false,
              outcomeDetail: `Cancelled: "${withdrawalReason}".`,
              decidedAt: new Date().toISOString(),
            }
          : r,
      ),
    );
  }

  return (
    <DeepModuleLayout className="requests-tab">
      {/* Left Column: Tabs & Summary Cards (11 share) */}
      <DeepModulePane as="aside" variant="primary" className="requests-tab__aside">
        {recordTabs ? (
          <div className="requests-tab__tabs">{recordTabs}</div>
        ) : null}

        <div className="deep-module-scroll-content thin-scrollbar requests-tab__aside-content">
          {/* Request Status Metrics */}
          <DeepModuleSection id="requests-status-summary" title="Room requests">
            <div className="space-y-2.5 text-[12.5px]">
              <div className="flex items-center justify-between border-b border-[var(--brand)]/10 pb-2 dark:border-white/10">
                <span className="text-[#555555] dark:text-[#9CA3AF]">All requests</span>
                <span className="font-[550] text-[#111111] dark:text-[#F3F4F6]">
                  {requests.length}
                </span>
              </div>
              <div className="flex items-center justify-between border-b border-[var(--brand)]/10 pb-2 dark:border-white/10">
                <span className="text-[#555555] dark:text-[#9CA3AF]">To do</span>
                <span className="font-[550] text-[var(--brand)] dark:text-[var(--brand-bright)]">
                  {pendingCount}
                </span>
              </div>
              <div className="flex items-center justify-between border-b border-[var(--brand)]/10 pb-2 dark:border-white/10">
                <span className="text-[#555555] dark:text-[#9CA3AF]">Done</span>
                <span className="font-[550] text-[#14B83C] dark:text-[#34D399]">
                  {acceptedCount}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#555555] dark:text-[#9CA3AF]">Cancelled</span>
                <span className="font-normal text-[#737373] dark:text-[#9CA3AF]">
                  {withdrawnCount}
                </span>
              </div>
            </div>
          </DeepModuleSection>

          {/* Verification Policy Notice */}
          <DeepModuleSection id="requests-policy-notice" title="How requests work">
            <div className="space-y-2 text-[12px] leading-relaxed text-[#555555] dark:text-[#9CA3AF]">
              <p>
                Anything the guest asks for during the stay goes here, and to Room requests
                for the staff who will do it.
              </p>
              <p className="text-[11.5px] text-[#737373] dark:text-[#9CA3AF]">
                A request can be cancelled until it is done.
              </p>
            </div>
          </DeepModuleSection>
        </div>
      </DeepModulePane>

      {/* Right Column: Signature Header & Requests List (9 share) */}
      <DeepModulePane variant="secondary" className="requests-tab__main">
        <div className="requests-header">
          <h2 id="requests-records-title" className="requests-header__title">
            Requests
          </h2>
          <p className="requests-header__subtitle">
            What this guest has asked for.
          </p>
        </div>

        <div
          className="thin-scrollbar requests-tab__content"
          aria-label="Guest requests"
        >
          {requests.length > 0 ? (
            <ul className="requests-list">
              {requests.map((entry) => (
                <RequestRow
                  key={`${entry.kind}-${entry.id}`}
                  entry={entry}
                  onWithdraw={handleWithdraw}
                />
              ))}
            </ul>
          ) : (
            <div className="requests-empty-state">
              <Clock
                className="requests-empty-state__icon h-6 w-6"
                strokeWidth={2}
                aria-hidden="true"
              />
              <p className="requests-empty-state__title">Nothing waiting</p>
              <p className="requests-empty-state__description">
                New requests will show here.
              </p>
            </div>
          )}
        </div>
      </DeepModulePane>
    </DeepModuleLayout>
  );
}
