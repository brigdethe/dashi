import { useState, type ReactNode } from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  Eye,
  AlertTriangle,
  Send,
  HelpCircle,
  ChevronDown,
} from 'lucide-react';
import { SignaturePill } from '../../../common/SignaturePill';
import {
  DATA_PURPOSES,
  NOT_COLLECTED_GROUPS,
  LETTER_TEMPLATES,
  INITIAL_ISSUED_LETTERS,
  ACCESS_LOG_EVENTS,
} from './privacyData';
import type {
  IssuedLetter,
  PrivacySubView,
} from './privacyTypes';
import {
  DeepModuleButton,
  DeepModuleSection,
  DeepModuleLayout,
  DeepModuleField,
  DeepModuleInput,
  DeepModulePane,
  DeepModuleTable,
} from '../../DeepModulePrimitives';

interface PrivacyTabProps {
  recordTabs?: ReactNode;
  initialSubView?: PrivacySubView;
}

const SUB_VIEWS: PrivacySubView[] = [
  'What we hold',
  'What we do not collect',
  'Messages',
  'Who looked',
  'Guest rights',
];

const STAY_FACTS = [
  ['Guest', 'Efua Nyarko'],
  ['Room', '301, Master'],
  ['Arrived', '24 December 2026'],
  ['Leaves', '27 December 2026'],
  ['Nights', '3'],
  ['Booked through', 'Front desk'],
] as const;

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function formatDateTime(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function PrivacyTab({
  recordTabs,
  initialSubView = 'What we hold',
}: PrivacyTabProps) {
  const [subView, setSubView] = useState<PrivacySubView>(initialSubView);
  const [addressedTo, setAddressedTo] = useState('');
  const [issuedLetters, setIssuedLetters] = useState<IssuedLetter[]>([]);
  const [requestSuccess, setRequestSuccess] = useState<string | null>(null);
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    identity: true,
    pay: true,
  });
  const [collapsedNotCollected, setCollapsedNotCollected] = useState<Record<string, boolean>>({});
  const [openRights, setOpenRights] = useState<Record<string, boolean>>({
    'get-copy': true,
    'correction': true,
    'ask-why': true,
    'delete': true,
    'decisions': false,
    'source': false,
  });

  function toggleSection(key: string) {
    setOpenSections((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  }

  function isSectionOpen(key: string): boolean {
    return Boolean(openSections[key]);
  }

  function toggleNotCollected(key: string) {
    setCollapsedNotCollected((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  }

  function isNotCollectedOpen(key: string): boolean {
    return !collapsedNotCollected[key];
  }

  function toggleRight(key: string) {
    setOpenRights((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  }

  function isRightOpen(key: string): boolean {
    return Boolean(openRights[key]);
  }

  function handleRequestLetter(templateCode: string) {
    const template = LETTER_TEMPLATES.find((t) => t.code === templateCode);
    if (!template) return;

    const recipient = addressedTo.trim() || 'Efua Nyarko';
    const newLetter: IssuedLetter = {
      id: `let-${Date.now()}`,
      addressedTo: recipient,
      templateCode,
      createdAt: new Date().toISOString(),
      state: template.selfService ? 'issued' : 'pending',
      body: template.selfService
        ? `${template.displayName} for Efua Nyarko, room 301, Tisha Hotel. 24 to 27 December 2026.`
        : undefined,
    };

    setIssuedLetters((prev) => [newLetter, ...prev]);
    setRequestSuccess(template.selfService ? `Sent to ${recipient}` : `Waiting for a manager to check it`);
    setAddressedTo('');
    setTimeout(() => setRequestSuccess(null), 4000);
  }

  const sensitiveReads = ACCESS_LOG_EVENTS.length;
  const lettersCount = issuedLetters.length;

  return (
    <DeepModuleLayout className="privacy-tab">
      {/* Left Column: Navigation & Summary (11 share) */}
      <DeepModulePane as="aside" variant="primary" className="privacy-tab__aside">
        {recordTabs ? (
          <div className="privacy-tab__tabs">{recordTabs}</div>
        ) : null}

        <div className="deep-module-scroll-content thin-scrollbar privacy-tab__aside-content">
          {/* Subview Nav Card */}
          <DeepModuleSection id="privacy-sections-nav" title="Privacy sections">
            <nav
              className="privacy-subview-nav flex flex-col gap-1"
              aria-label="Privacy subviews"
            >
              {SUB_VIEWS.map((item) => {
                const isActive = item === subView;
                return (
                  <DeepModuleButton
                    variant="text"
                    key={item}
                    type="button"
                    onClick={() => setSubView(item)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`privacy-subview-btn relative z-[1] flex items-center justify-between rounded-xl px-3 py-2 text-[12.5px] transition-colors duration-200 cursor-pointer ${
                      isActive
                        ? 'text-white font-medium hover:text-white'
                        : 'text-[#505050] hover:text-[#111111] font-normal dark:text-[#9CA3AF] dark:hover:text-[#F3F4F6]'
                    }`}
                  >
                    {isActive ? (
                      <SignaturePill
                        layoutId="privacy-subview-pill"
                        className="!rounded-xl"
                      />
                    ) : null}
                    <span className="relative z-[1]">{item}</span>
                  </DeepModuleButton>
                );
              })}
            </nav>
          </DeepModuleSection>

          {/* Privacy Metrics */}
          <DeepModuleSection id="privacy-metrics-summary" title="At a glance">
            <div className="space-y-2 text-[12px]">
              <div className="flex items-center justify-between border-b border-[var(--brand)]/10 pb-1.5 dark:border-white/10">
                <span className="text-[#555555] dark:text-[#9CA3AF]">Kinds of details kept</span>
                <span className="font-semibold text-[#111111] dark:text-[#F3F4F6]">
                  {DATA_PURPOSES.length}
                </span>
              </div>
              <div className="flex items-center justify-between border-b border-[var(--brand)]/10 pb-1.5 dark:border-white/10">
                <span className="text-[#555555] dark:text-[#9CA3AF]">Times opened</span>
                <span className="font-semibold text-[var(--brand)] dark:text-[var(--brand-bright)]">
                  {sensitiveReads}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#555555] dark:text-[#9CA3AF]">Messages sent</span>
                <span className="font-semibold text-[#111111] dark:text-[#F3F4F6]">
                  {lettersCount}
                </span>
              </div>
            </div>
          </DeepModuleSection>

          {/* Act 843 Legal Compliance Notice - Compact Plain Text */}
          <div id="privacy-act843-notice" className="px-1 text-[11px] leading-relaxed text-[#737373] dark:text-[#9CA3AF]">
            <h3 id="privacy-act843-notice-title" className="sr-only">Data protection</h3>
            <p>
              Guest details are covered by the Ghana Data Protection Act 2012 (Act 843) and the Data Protection Commission (<span className="text-[var(--brand)] dark:text-[var(--brand-bright)]">dataprotection.org.gh</span>).
            </p>
          </div>
        </div>
      </DeepModulePane>

      {/* Right Column: Active Subview Content (9 share) */}
      <DeepModulePane variant="secondary" className="thin-scrollbar privacy-tab__main">
        {/* Header */}
        <div className="privacy-header">
          <h2 id="privacy-section-title" className="privacy-header__title">
            {subView}
          </h2>
          <p className="privacy-header__subtitle">
            {subView === 'What we hold' &&
              'What is kept about this guest, and why.'}
            {subView === 'What we do not collect' &&
              'Things the hotel never records.'}
            {subView === 'Messages' &&
              'Send this guest a confirmation, receipt, or reminder.'}
            {subView === 'Who looked' &&
              'Every time staff opened this record.'}
            {subView === 'Guest rights' &&
              'What a guest can ask the hotel to do.'}
          </p>
        </div>

        {/* Main Content */}
        <div
          className="privacy-tab__content"
          aria-label={`Privacy: ${subView}`}
        >
          {/* 1. What we hold */}
          {subView === 'What we hold' ? (
            <div className="space-y-4">
              {/* Employment Record Facts Table */}
              <section className="privacy-section">
                <button
                  type="button"
                  id="privacy-section-toggle-facts"
                  onClick={() => toggleSection('facts')}
                  aria-expanded={isSectionOpen('facts')}
                  aria-controls="privacy-section-facts"
                  className="privacy-section-toggle"
                >
                  <span>This stay</span>
                  <ChevronDown
                    className={`privacy-section-chevron ${
                      !isSectionOpen('facts') ? 'privacy-section-chevron--collapsed' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <div
                  id="privacy-section-facts"
                  role="region"
                  aria-labelledby="privacy-section-toggle-facts"
                  aria-hidden={!isSectionOpen('facts')}
                  className={`privacy-accordion-panel ${
                    isSectionOpen('facts')
                      ? 'privacy-accordion-panel--open'
                      : 'privacy-accordion-panel--collapsed'
                  }`}
                >
                  <div className="privacy-accordion-panel__inner">
                    <DeepModuleTable className="text-[12px]">
                      <tbody className="divide-y divide-[#E5E7EB] dark:divide-white/10">
                        {STAY_FACTS.map(([label, value]) => (
                          <tr key={label}>
                            <td className="py-2 text-[#737373] dark:text-[#9CA3AF]">{label}</td>
                            <td className="py-2 text-right font-semibold text-[#111111] dark:text-[#F3F4F6]">
                              {value}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </DeepModuleTable>
                  </div>
                </div>
              </section>

              {/* Identity and contact */}
              <section className="privacy-section">
                <button
                  type="button"
                  id="privacy-section-toggle-identity"
                  onClick={() => toggleSection('identity')}
                  aria-expanded={isSectionOpen('identity')}
                  aria-controls="privacy-section-identity"
                  className="privacy-section-toggle"
                >
                  <span>Name and contact</span>
                  <ChevronDown
                    className={`privacy-section-chevron ${
                      !isSectionOpen('identity') ? 'privacy-section-chevron--collapsed' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <div
                  id="privacy-section-identity"
                  role="region"
                  aria-labelledby="privacy-section-toggle-identity"
                  aria-hidden={!isSectionOpen('identity')}
                  className={`privacy-accordion-panel ${
                    isSectionOpen('identity')
                      ? 'privacy-accordion-panel--open'
                      : 'privacy-accordion-panel--collapsed'
                  }`}
                >
                  <div className="privacy-accordion-panel__inner space-y-2">
                    <ul className="grid grid-cols-3 gap-x-3 gap-y-1.5 pt-0.5" aria-label="Name and contact fields">
                      {[
                        'Name',
                        'Phone',
                        'Email',
                        'Home address',
                        'ID seen',
                        'Emergency contact',
                      ].map((field) => (
                        <li key={field} className="privacy-bullet-item">
                          <span className="privacy-bullet-dot" aria-hidden="true" />
                          <span>{field}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="space-y-1 pt-0.5">
                      <p className="text-[11.5px] leading-snug text-[#555555] dark:text-[#9CA3AF]">
                        <strong className="font-semibold text-[#111111] dark:text-[#F3F4F6]">Why: </strong>
                        To know who is staying and reach them, or someone close to them, if needed.
                      </p>
                      <p className="text-[11px] leading-snug text-[#737373] dark:text-[#9CA3AF]">
                        <strong className="text-[#555555] dark:text-[#D1D5DB]">Kept: </strong>
                        As long as the hotel’s records rule says.
                      </p>
                      <p className="text-[11px] leading-snug text-[#737373] dark:text-[#9CA3AF]">
                        <strong className="text-[#555555] dark:text-[#D1D5DB]">Who sees it: </strong>
                        Front desk, manager, and owner.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Employment */}
              <section className="privacy-section">
                <button
                  type="button"
                  id="privacy-section-toggle-employment"
                  onClick={() => toggleSection('employment')}
                  aria-expanded={isSectionOpen('employment')}
                  aria-controls="privacy-section-employment"
                  className="privacy-section-toggle"
                >
                  <span>Stays</span>
                  <ChevronDown
                    className={`privacy-section-chevron ${
                      !isSectionOpen('employment') ? 'privacy-section-chevron--collapsed' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <div
                  id="privacy-section-employment"
                  role="region"
                  aria-labelledby="privacy-section-toggle-employment"
                  aria-hidden={!isSectionOpen('employment')}
                  className={`privacy-accordion-panel ${
                    isSectionOpen('employment')
                      ? 'privacy-accordion-panel--open'
                      : 'privacy-accordion-panel--collapsed'
                  }`}
                >
                  <div className="privacy-accordion-panel__inner space-y-2">
                    <ul className="grid grid-cols-3 gap-x-3 gap-y-1.5 pt-0.5" aria-label="Stay fields">
                      {[
                        'Room',
                        'Dates',
                        'Number of guests',
                        'Who booked',
                        'Past stays',
                      ].map((field) => (
                        <li key={field} className="privacy-bullet-item">
                          <span className="privacy-bullet-dot" aria-hidden="true" />
                          <span>{field}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="space-y-1 pt-0.5">
                      <p className="text-[11.5px] leading-snug text-[#555555] dark:text-[#9CA3AF]">
                        <strong className="font-semibold text-[#111111] dark:text-[#F3F4F6]">Why: </strong>
                        To hold the room and prepare it on time.
                      </p>
                      <p className="text-[11px] leading-snug text-[#737373] dark:text-[#9CA3AF]">
                        <strong className="text-[#555555] dark:text-[#D1D5DB]">Kept: </strong>
                        As long as the hotel’s records rule says.
                      </p>
                      <p className="text-[11px] leading-snug text-[#737373] dark:text-[#9CA3AF]">
                        <strong className="text-[#555555] dark:text-[#D1D5DB]">Who sees it: </strong>
                        Front desk, manager, and owner.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Pay */}
              <section className="privacy-section">
                <button
                  type="button"
                  id="privacy-section-toggle-pay"
                  onClick={() => toggleSection('pay')}
                  aria-expanded={isSectionOpen('pay')}
                  aria-controls="privacy-section-pay"
                  className="privacy-section-toggle"
                >
                  <span>Payments</span>
                  <ChevronDown
                    className={`privacy-section-chevron ${
                      !isSectionOpen('pay') ? 'privacy-section-chevron--collapsed' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <div
                  id="privacy-section-pay"
                  role="region"
                  aria-labelledby="privacy-section-toggle-pay"
                  aria-hidden={!isSectionOpen('pay')}
                  className={`privacy-accordion-panel ${
                    isSectionOpen('pay')
                      ? 'privacy-accordion-panel--open'
                      : 'privacy-accordion-panel--collapsed'
                  }`}
                >
                  <div className="privacy-accordion-panel__inner space-y-2">
                    <ul className="grid grid-cols-3 gap-x-3 gap-y-1.5 pt-0.5" aria-label="Payment fields">
                      {[
                        'Charges',
                        'Deposits',
                        'MoMo number',
                        'Receipts',
                      ].map((field) => (
                        <li key={field} className="privacy-bullet-item">
                          <span className="privacy-bullet-dot" aria-hidden="true" />
                          <span>{field}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="space-y-1 pt-0.5">
                      <p className="text-[11.5px] leading-snug text-[#555555] dark:text-[#9CA3AF]">
                        <strong className="font-semibold text-[#111111] dark:text-[#F3F4F6]">Why: </strong>
                        To work out the bill and prove what was paid.
                      </p>
                      <p className="text-[11px] leading-snug text-[#737373] dark:text-[#9CA3AF]">
                        <strong className="text-[#555555] dark:text-[#D1D5DB]">Kept: </strong>
                        As long as the hotel’s records rule says.
                      </p>
                      <p className="text-[11px] leading-snug text-[#737373] dark:text-[#9CA3AF]">
                        <strong className="text-[#555555] dark:text-[#D1D5DB]">Who sees it: </strong>
                        Front desk, manager, and owner.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Attendance */}
              <section className="privacy-section">
                <button
                  type="button"
                  id="privacy-section-toggle-attendance"
                  onClick={() => toggleSection('attendance')}
                  aria-expanded={isSectionOpen('attendance')}
                  aria-controls="privacy-section-attendance"
                  className="privacy-section-toggle"
                >
                  <span>Papers</span>
                  <ChevronDown
                    className={`privacy-section-chevron ${
                      !isSectionOpen('attendance') ? 'privacy-section-chevron--collapsed' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <div
                  id="privacy-section-attendance"
                  role="region"
                  aria-labelledby="privacy-section-toggle-attendance"
                  aria-hidden={!isSectionOpen('attendance')}
                  className={`privacy-accordion-panel ${
                    isSectionOpen('attendance')
                      ? 'privacy-accordion-panel--open'
                      : 'privacy-accordion-panel--collapsed'
                  }`}
                >
                  <div className="privacy-accordion-panel__inner space-y-2">
                    <ul className="grid grid-cols-3 gap-x-3 gap-y-1.5 pt-0.5" aria-label="Paper fields">
                      {[
                        'Registration form',
                        'Booking confirmation',
                        'Deposit receipt',
                      ].map((field) => (
                        <li key={field} className="privacy-bullet-item">
                          <span className="privacy-bullet-dot" aria-hidden="true" />
                          <span>{field}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="space-y-1 pt-0.5">
                      <p className="text-[11.5px] leading-snug text-[#555555] dark:text-[#9CA3AF]">
                        <strong className="font-semibold text-[#111111] dark:text-[#F3F4F6]">Why: </strong>
                        To show what was agreed and signed.
                      </p>
                      <p className="text-[11px] leading-snug text-[#737373] dark:text-[#9CA3AF]">
                        <strong className="text-[#555555] dark:text-[#D1D5DB]">Kept: </strong>
                        As long as the hotel’s records rule says.
                      </p>
                      <p className="text-[11px] leading-snug text-[#737373] dark:text-[#9CA3AF]">
                        <strong className="text-[#555555] dark:text-[#D1D5DB]">Who sees it: </strong>
                        Front desk, manager, and owner.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Performance */}
              <section className="privacy-section">
                <button
                  type="button"
                  id="privacy-section-toggle-performance"
                  onClick={() => toggleSection('performance')}
                  aria-expanded={isSectionOpen('performance')}
                  aria-controls="privacy-section-performance"
                  className="privacy-section-toggle"
                >
                  <span>Requests</span>
                  <ChevronDown
                    className={`privacy-section-chevron ${
                      !isSectionOpen('performance') ? 'privacy-section-chevron--collapsed' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <div
                  id="privacy-section-performance"
                  role="region"
                  aria-labelledby="privacy-section-toggle-performance"
                  aria-hidden={!isSectionOpen('performance')}
                  className={`privacy-accordion-panel ${
                    isSectionOpen('performance')
                      ? 'privacy-accordion-panel--open'
                      : 'privacy-accordion-panel--collapsed'
                  }`}
                >
                  <div className="privacy-accordion-panel__inner space-y-2">
                    <ul className="grid grid-cols-3 gap-x-3 gap-y-1.5 pt-0.5" aria-label="Request fields">
                      {[
                        'What was asked for',
                        'When it was asked',
                        'When it was done',
                      ].map((field) => (
                        <li key={field} className="privacy-bullet-item">
                          <span className="privacy-bullet-dot" aria-hidden="true" />
                          <span>{field}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="space-y-1 pt-0.5">
                      <p className="text-[11.5px] leading-snug text-[#555555] dark:text-[#9CA3AF]">
                        <strong className="font-semibold text-[#111111] dark:text-[#F3F4F6]">Why: </strong>
                        To make sure each request gets done.
                      </p>
                      <p className="text-[11px] leading-snug text-[#737373] dark:text-[#9CA3AF]">
                        <strong className="text-[#555555] dark:text-[#D1D5DB]">Kept: </strong>
                        Until the stay is over and the bill is settled.
                      </p>
                      <p className="text-[11px] leading-snug text-[#737373] dark:text-[#9CA3AF]">
                        <strong className="text-[#555555] dark:text-[#D1D5DB]">Who sees it: </strong>
                        Front desk, manager, and owner.
                      </p>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          ) : null}

          {/* 2. What we do not collect */}
          {subView === 'What we do not collect' ? (
            <div className="space-y-4">
              <div className="flex items-start gap-2 border-b border-[var(--brand)]/10 pb-3 dark:border-white/10">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#111111] dark:text-[#F3F4F6]"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <p className="text-[11.5px] leading-relaxed text-[#374151] dark:text-[#D1D5DB]">
                  <strong className="font-semibold text-[#111111] dark:text-[#F3F4F6]">
                    These cannot be saved in this system.{' '}
                  </strong>
                  There is no place to record them, for any guest.
                </p>
              </div>

              <div className="space-y-4">
                {NOT_COLLECTED_GROUPS.map((group) => {
                  const groupId = `privacy-not-collected-${group.group.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
                  const toggleId = `${groupId}-toggle`;
                  const isOpen = isNotCollectedOpen(group.group);

                  return (
                    <section key={group.group} className="privacy-section">
                      <button
                        type="button"
                        id={toggleId}
                        onClick={() => toggleNotCollected(group.group)}
                        aria-expanded={isOpen}
                        aria-controls={groupId}
                        className="privacy-section-toggle"
                      >
                        <span>{group.group}</span>
                        <ChevronDown
                          className={`privacy-section-chevron ${
                            !isOpen ? 'privacy-section-chevron--collapsed' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      <div
                        id={groupId}
                        role="region"
                        aria-labelledby={toggleId}
                        aria-hidden={!isOpen}
                        className={`privacy-accordion-panel ${
                          isOpen
                            ? 'privacy-accordion-panel--open'
                            : 'privacy-accordion-panel--collapsed'
                        }`}
                      >
                        <div className="privacy-accordion-panel__inner">
                          <ul className="space-y-2">
                            {group.items.map((item) => (
                              <li key={item.name} className="flex items-start gap-2 text-[11.5px]">
                                <CheckCircle2
                                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#111111] dark:text-[#F3F4F6]"
                                  strokeWidth={2}
                                  aria-hidden="true"
                                />
                                <div className="min-w-0">
                                  <p className="font-semibold text-[#111111] dark:text-[#F3F4F6]">
                                    {item.name}
                                  </p>
                                  <p className="text-[11px] leading-snug text-[#737373] dark:text-[#9CA3AF]">
                                    {item.meaning}
                                  </p>
                                </div>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </section>
                  );
                })}
              </div>
            </div>
          ) : null}

          {/* 3. Letters */}
          {subView === 'Messages' ? (
            <div className="space-y-4">
              <section className="privacy-section space-y-3">
                <h3 className="privacy-section-title">Send a message</h3>
                <p className="text-[12px] leading-relaxed text-[#555555] dark:text-[#9CA3AF]">
                  Each message fills itself in from the booking, so names, dates, and amounts are always right.
                </p>
                <DeepModuleField
                  id="letter-recipient-input"
                  label="Send to"
                  className="space-y-1"
                  labelClassName="block !text-[11px] font-semibold uppercase tracking-[0.04em] text-[#737373] dark:text-[#9CA3AF]"
                >
                  <DeepModuleInput
                    id="letter-recipient-input"
                    type="text"
                    value={addressedTo}
                    onChange={(e) => setAddressedTo(e.target.value)}
                    placeholder="Efua Nyarko, 024 000 0021"
                    className="privacy-input max-w-[420px]"
                  />
                </DeepModuleField>
                {requestSuccess ? (
                  <div className="rounded-lg bg-[#DCFCE7] p-2 text-[11.5px] font-medium text-[#166534] dark:bg-emerald-950/40 dark:text-emerald-300">
                    {requestSuccess}
                  </div>
                ) : null}
                <div className="pt-1">
                  <DeepModuleTable>
                    <tbody className="divide-y divide-[#E5E7EB] dark:divide-white/10">
                      {LETTER_TEMPLATES.map((tpl) => (
                        <tr key={tpl.id} className="group">
                          <td className="py-3 pr-4 align-top">
                            <div className="flex flex-col gap-0.5">
                              <p className="text-[13px] font-semibold text-[#111111] dark:text-[#F3F4F6]">
                                {tpl.displayName}
                              </p>
                              <p className="text-[11px] text-[#737373] dark:text-[#9CA3AF]">
                                Fills in: {tpl.placeholders.join(', ').replaceAll('_', ' ')}
                              </p>
                              <span
                                className={`inline-flex items-center gap-1.5 text-[11px] font-medium ${
                                  tpl.selfService
                                    ? 'text-[#166534] dark:text-[#86EFAC]'
                                    : 'text-[#555555] dark:text-[#9CA3AF]'
                                }`}
                              >
                                <span
                                  className={`h-1.5 w-1.5 rounded-full ${
                                    tpl.selfService ? 'bg-[#16a34a]' : 'bg-[#9ca3af]'
                                  }`}
                                />
                                <span>
                                  {tpl.selfService
                                    ? 'Sent straight away'
                                    : 'A manager checks it first'}
                                </span>
                              </span>
                            </div>
                          </td>
                          <td className="py-3 pl-4 text-right align-middle">
                            <button
                              type="button"
                              onClick={() => handleRequestLetter(tpl.code)}
                              className="inline-block text-[12px] font-semibold text-[var(--brand)] hover:underline dark:text-[var(--brand-bright)]"
                            >
                              Send
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </DeepModuleTable>
                </div>
              </section>

              <section className="privacy-section privacy-section--noborder space-y-2.5">
                <h3 className="privacy-section-title">Sent from here</h3>
                {issuedLetters.length === 0 ? (
                  <p className="text-[12px] text-[#737373] dark:text-[#9CA3AF]">
                    Nothing sent yet.
                  </p>
                ) : (
                  <div className="flex flex-col gap-3">
                    {issuedLetters.map((issue) => (
                      <div
                        key={issue.id}
                        className="rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-3.5 dark:border-white/10 dark:bg-white/[0.03]"
                      >
                        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                          <p className="text-[12.5px] font-semibold text-[#111111] dark:text-[#F3F4F6]">
                            {issue.addressedTo}
                            <span className="ml-2 text-[11px] font-normal text-[#737373] dark:text-[#9CA3AF]">
                              {formatDateTime(issue.createdAt)}
                            </span>
                          </p>
                          <span
                            className={`inline-flex items-center gap-1.5 text-[11px] font-medium ${
                              issue.state === 'issued'
                                ? 'text-[#166534] dark:text-[#86EFAC]'
                                : 'text-[#92400E] dark:text-[#FDE68A]'
                            }`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${
                                issue.state === 'issued' ? 'bg-[#16a34a]' : 'bg-[#d97706]'
                              }`}
                            />
                            <span>{issue.state === 'issued' ? 'Sent' : 'Waiting for a check'}</span>
                          </span>
                        </div>
                        {issue.state === 'issued' ? (
                          <pre className="overflow-x-auto whitespace-pre-wrap rounded-lg bg-white p-2.5 font-sans text-[11px] leading-relaxed text-[#374151] dark:bg-white/[0.05] dark:text-[#D1D5DB]">
                            {issue.body}
                          </pre>
                        ) : (
                          <p className="text-[11.5px] text-[#737373] dark:text-[#9CA3AF]">
                            A manager has not checked this yet.
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </div>
          ) : null}

          {/* 4. Who looked */}
          {subView === 'Who looked' ? (
            <section className="privacy-section privacy-section--noborder space-y-3">
              <h3 className="privacy-section-title">Who has opened this record</h3>
              <p className="text-[12px] leading-relaxed text-[#555555] dark:text-[#9CA3AF]">
                Every time staff open the bill or ID, it is written here, even when they are refused.
              </p>

              {ACCESS_LOG_EVENTS.length === 0 ? (
                <p className="text-[12px] leading-relaxed text-[#737373] dark:text-[#9CA3AF]">
                  Nobody has opened this record yet.
                </p>
              ) : (
                <div className="pt-1">
                  <DeepModuleTable>
                    <tbody className="divide-y divide-[#E5E7EB] dark:divide-white/10">
                      {ACCESS_LOG_EVENTS.map((event, idx) => (
                        <tr
                          key={`${event.actorPersonId}-${event.occurredAt}-${idx}`}
                          className="group"
                        >
                          <td className="py-3 pr-4 align-top">
                            <div className="flex flex-col gap-0.5">
                              <p className="text-[13px] font-semibold text-[#111111] dark:text-[#F3F4F6]">
                                {event.fieldGroup}
                              </p>
                              <p className="text-[11.5px] leading-snug text-[#737373] dark:text-[#9CA3AF]">
                                {event.actorName} &middot; {event.purpose}
                              </p>
                            </div>
                          </td>
                          <td className="whitespace-nowrap py-3 px-3 text-right align-middle">
                            <span className="font-mono text-[11px] text-[#737373] dark:text-[#9CA3AF]">
                              {formatDateTime(event.occurredAt)}
                            </span>
                          </td>
                          <td className="whitespace-nowrap py-3 pl-3 text-right align-middle">
                            <span
                              className={`inline-flex items-center gap-1.5 text-[11.5px] font-medium ${
                                event.outcome === 'viewed'
                                  ? 'text-[var(--brand)] dark:text-[var(--brand-bright)]'
                                  : 'text-[#DC2626] dark:text-[#F87171]'
                              }`}
                            >
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${
                                  event.outcome === 'viewed'
                                    ? 'bg-[var(--brand)] dark:bg-[var(--brand-bright)]'
                                    : 'bg-[#DC2626]'
                                }`}
                              />
                              <span>{event.outcome === 'viewed' ? 'Viewed' : 'Refused'}</span>
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </DeepModuleTable>
                </div>
              )}

              <p className="border-t border-[#E5E7EB] pt-3 text-[11px] text-[#737373] dark:border-white/10 dark:text-[#9CA3AF]">
                Nobody can edit or delete this list.
              </p>
            </section>
          ) : null}

          {/* 5. Your rights */}
          {subView === 'Guest rights' ? (
            <div className="space-y-4">
              {/* 1. Get a copy */}
              <section className="privacy-section">
                <button
                  type="button"
                  id="privacy-right-toggle-get-copy"
                  onClick={() => toggleRight('get-copy')}
                  aria-expanded={isRightOpen('get-copy')}
                  aria-controls="privacy-right-get-copy"
                  className="privacy-section-toggle"
                >
                  <span>Get a copy</span>
                  <ChevronDown
                    className={`privacy-section-chevron ${
                      !isRightOpen('get-copy') ? 'privacy-section-chevron--collapsed' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <div
                  id="privacy-right-get-copy"
                  role="region"
                  aria-labelledby="privacy-right-toggle-get-copy"
                  aria-hidden={!isRightOpen('get-copy')}
                  className={`privacy-accordion-panel ${
                    isRightOpen('get-copy')
                      ? 'privacy-accordion-panel--open'
                      : 'privacy-accordion-panel--collapsed'
                  }`}
                >
                  <div className="privacy-accordion-panel__inner space-y-1.5">
                    <p className="text-[11.5px] leading-relaxed text-[#555555] dark:text-[#9CA3AF]">
                      A guest can ask to see what the hotel holds, or have it printed.
                    </p>
                    <p className="text-[11px] font-medium text-[var(--brand)] dark:text-[var(--brand-bright)]">
                      Print from this record
                    </p>
                  </div>
                </div>
              </section>

              {/* 2. Request a correction */}
              <section className="privacy-section">
                <button
                  type="button"
                  id="privacy-right-toggle-correction"
                  onClick={() => toggleRight('correction')}
                  aria-expanded={isRightOpen('correction')}
                  aria-controls="privacy-right-correction"
                  className="privacy-section-toggle"
                >
                  <span>Request a correction</span>
                  <ChevronDown
                    className={`privacy-section-chevron ${
                      !isRightOpen('correction') ? 'privacy-section-chevron--collapsed' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <div
                  id="privacy-right-correction"
                  role="region"
                  aria-labelledby="privacy-right-toggle-correction"
                  aria-hidden={!isRightOpen('correction')}
                  className={`privacy-accordion-panel ${
                    isRightOpen('correction')
                      ? 'privacy-accordion-panel--open'
                      : 'privacy-accordion-panel--collapsed'
                  }`}
                >
                  <div className="privacy-accordion-panel__inner space-y-1.5">
                    <p className="text-[11.5px] leading-relaxed text-[#555555] dark:text-[#9CA3AF]">
                      A guest can ask for a wrong detail to be fixed. Check their ID first.
                    </p>
                    <p className="text-[11px] font-medium text-[#166534] dark:text-[#86EFAC]">
                      Change it in Details
                    </p>
                  </div>
                </div>
              </section>

              {/* 3. Ask why */}
              <section className="privacy-section">
                <button
                  type="button"
                  id="privacy-right-toggle-ask-why"
                  onClick={() => toggleRight('ask-why')}
                  aria-expanded={isRightOpen('ask-why')}
                  aria-controls="privacy-right-ask-why"
                  className="privacy-section-toggle"
                >
                  <span>Ask why</span>
                  <ChevronDown
                    className={`privacy-section-chevron ${
                      !isRightOpen('ask-why') ? 'privacy-section-chevron--collapsed' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <div
                  id="privacy-right-ask-why"
                  role="region"
                  aria-labelledby="privacy-right-toggle-ask-why"
                  aria-hidden={!isRightOpen('ask-why')}
                  className={`privacy-accordion-panel ${
                    isRightOpen('ask-why')
                      ? 'privacy-accordion-panel--open'
                      : 'privacy-accordion-panel--collapsed'
                  }`}
                >
                  <div className="privacy-accordion-panel__inner space-y-1.5">
                    <p className="text-[11.5px] leading-relaxed text-[#555555] dark:text-[#9CA3AF]">
                      A guest can ask why a detail is kept. The answers are in What we hold.
                    </p>
                    <p className="text-[11px] font-medium text-[#555555] dark:text-[#9CA3AF]">
                      Answered in What we hold
                    </p>
                  </div>
                </div>
              </section>

              {/* 4. Ask us to delete */}
              <section className="privacy-section">
                <button
                  type="button"
                  id="privacy-right-toggle-delete"
                  onClick={() => toggleRight('delete')}
                  aria-expanded={isRightOpen('delete')}
                  aria-controls="privacy-right-delete"
                  className="privacy-section-toggle"
                >
                  <span>Ask us to delete</span>
                  <ChevronDown
                    className={`privacy-section-chevron ${
                      !isRightOpen('delete') ? 'privacy-section-chevron--collapsed' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <div
                  id="privacy-right-delete"
                  role="region"
                  aria-labelledby="privacy-right-toggle-delete"
                  aria-hidden={!isRightOpen('delete')}
                  className={`privacy-accordion-panel ${
                    isRightOpen('delete')
                      ? 'privacy-accordion-panel--open'
                      : 'privacy-accordion-panel--collapsed'
                  }`}
                >
                  <div className="privacy-accordion-panel__inner space-y-1.5">
                    <p className="text-[11.5px] leading-relaxed text-[#555555] dark:text-[#9CA3AF]">
                      A guest can ask for details to be removed. Payment records may have to stay.
                    </p>
                    <p className="text-[11px] font-medium text-[#92400E] dark:text-[#FDE68A]">
                      Ask the manager first
                    </p>
                  </div>
                </div>
              </section>

              {/* 5. Decisions about you */}
              <section className="privacy-section">
                <button
                  type="button"
                  id="privacy-right-toggle-decisions"
                  onClick={() => toggleRight('decisions')}
                  aria-expanded={isRightOpen('decisions')}
                  aria-controls="privacy-right-decisions"
                  className="privacy-section-toggle"
                >
                  <span>Decisions about a guest</span>
                  <ChevronDown
                    className={`privacy-section-chevron ${
                      !isRightOpen('decisions') ? 'privacy-section-chevron--collapsed' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <div
                  id="privacy-right-decisions"
                  role="region"
                  aria-labelledby="privacy-right-toggle-decisions"
                  aria-hidden={!isRightOpen('decisions')}
                  className={`privacy-accordion-panel ${
                    isRightOpen('decisions')
                      ? 'privacy-accordion-panel--open'
                      : 'privacy-accordion-panel--collapsed'
                  }`}
                >
                  <div className="privacy-accordion-panel__inner">
                    <p className="text-[11.5px] leading-relaxed text-[#555555] dark:text-[#9CA3AF]">
                      The system never refuses a guest or adds a charge by itself. A person always decides.
                    </p>
                  </div>
                </div>
              </section>

              {/* 6. Regulatory authority */}
              <section className="privacy-section privacy-section--noborder">
                <button
                  type="button"
                  id="privacy-right-toggle-source"
                  onClick={() => toggleRight('source')}
                  aria-expanded={isRightOpen('source')}
                  aria-controls="privacy-right-source"
                  className="privacy-section-toggle"
                >
                  <span className="flex items-center gap-1.5">
                    <HelpCircle className="h-3.5 w-3.5 text-[#111111] dark:text-[#F3F4F6]" strokeWidth={2} />
                    <span>Where these rights come from</span>
                  </span>
                  <ChevronDown
                    className={`privacy-section-chevron ${
                      !isRightOpen('source') ? 'privacy-section-chevron--collapsed' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <div
                  id="privacy-right-source"
                  role="region"
                  aria-labelledby="privacy-right-toggle-source"
                  aria-hidden={!isRightOpen('source')}
                  className={`privacy-accordion-panel ${
                    isRightOpen('source')
                      ? 'privacy-accordion-panel--open'
                      : 'privacy-accordion-panel--collapsed'
                  }`}
                >
                  <div className="privacy-accordion-panel__inner">
                    <p className="text-[11.5px] leading-relaxed text-[#555555] dark:text-[#9CA3AF]">
                      The Ghana Data Protection Act 2012 (Act 843). A guest who is not happy with an answer
                      can contact the Data Protection Commission at{' '}
                      <span className="font-semibold text-[var(--brand)] dark:text-[var(--brand-bright)]">
                        dataprotection.org.gh
                      </span>
                      .
                    </p>
                  </div>
                </div>
              </section>
            </div>
          ) : null}
        </div>
      </DeepModulePane>
    </DeepModuleLayout>
  );
}
