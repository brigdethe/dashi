import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import {
  DeepModuleButton,
  DeepModuleCard,
  DeepModuleField,
  DeepModuleInput,
  DeepModuleLayout,
  DeepModulePane,
  DeepModuleSelect,
  DeepModuleTable,
} from '../DeepModulePrimitives';
import { TopTab } from '../../TopTab';
import { SignaturePill } from '../../common/SignaturePill';
import { REQUEST_TIME_AWAY_FIXTURE } from './requestTimeAwayData';
import type {
  LeaveRequest,
  LeaveRequestDraft,
  LeaveRequestState,
  RequestTimeAwayModel,
} from './requestTimeAwayTypes';

const TOTAL_ROOMS = 11;

const STATE_LABEL: Record<LeaveRequestState, string> = {
  requested: 'Pending',
  approved: 'Confirmed',
  declined: 'No-show',
  cancelled: 'Cancelled',
};

const money = (amount: number) =>
  `GH₵${amount.toLocaleString('en-GB', { minimumFractionDigits: 2 })}`;
const nightLabel = (nights: number) => `${nights} ${nights === 1 ? 'night' : 'nights'}`;

/** Whole nights between two dates, or null when the dates do not make a stay. */
export const nightsBetween = (firstDay: string, lastDay: string): number | null => {
  if (!firstDay || !lastDay) return null;
  const nights = Math.round((Date.parse(lastDay) - Date.parse(firstDay)) / 86_400_000);
  return nights > 0 ? nights : null;
};

const formatNumericDate = (first: string, last: string) => {
  const f = new Date(`${first}T00:00:00`);
  const l = new Date(`${last}T00:00:00`);
  const fDay = String(f.getDate()).padStart(2, '0');
  const fMonth = String(f.getMonth() + 1).padStart(2, '0');
  const lDay = String(l.getDate()).padStart(2, '0');
  const lMonth = String(l.getMonth() + 1).padStart(2, '0');

  if (first === last) {
    return `${fDay}/${fMonth}/${f.getFullYear()}`;
  }
  return `${fDay}/${fMonth}/${f.getFullYear()} – ${lDay}/${lMonth}/${l.getFullYear()}`;
};

/** How busy a day was. The colours are the ones BeaconOS already used for attendance. */
const dayStatus = (taken: number) =>
  taken >= 5
    ? { tone: 'present', label: 'Busy' }
    : taken >= 2
      ? { tone: 'on_leave', label: 'Steady' }
      : { tone: 'rest_day', label: 'Quiet' };

const formatDayDate = (isoDate: string) => {
  const d = new Date(`${isoDate}T00:00:00`);
  const weekday = d.toLocaleDateString('en-GB', { weekday: 'short' });
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();
  return `${weekday}, ${day}/${month}/${year}`;
};

export interface RequestTimeAwayModuleProps {
  model?: RequestTimeAwayModel;
  initialTab?: string;
  onSubmitRequest?: (draft: LeaveRequestDraft) => void;
  onWithdrawRequest?: (request: LeaveRequest) => void;
}

export function RequestTimeAwayModule({
  model = REQUEST_TIME_AWAY_FIXTURE,
  initialTab,
  onSubmitRequest,
  onWithdrawRequest,
}: RequestTimeAwayModuleProps) {
  const [activeTab, setActiveTab] = useState(initialTab ?? 'New booking');
  const [roomTypeId, setRoomTypeId] = useState(model.roomTypes[0]?.id ?? '');
  const [firstDay, setFirstDay] = useState('');
  const [lastDay, setLastDay] = useState('');
  const [guest, setGuest] = useState('');
  const [isAttendanceOpen, setIsAttendanceOpen] = useState(true);
  const [isBalancesOpen, setIsBalancesOpen] = useState(false);
  const [isRequestsOpen, setIsRequestsOpen] = useState(false);
  const [isLedgerOpen, setIsLedgerOpen] = useState(false);
  const [historyFilter, setHistoryFilter] = useState<'7 days' | '30 days' | 'Custom'>('30 days');
  const [customDays, setCustomDays] = useState('14');
  const nights = nightsBetween(firstDay, lastDay);

  const draft = useMemo<LeaveRequestDraft>(() => ({
    roomTypeId,
    firstDay,
    lastDay,
    nights: nights ?? 0,
    guest: guest.trim(),
  }), [firstDay, lastDay, roomTypeId, guest, nights]);

  const requestIsComplete = Boolean(roomTypeId && nights && draft.guest);
  const chosenType = model.roomTypes.find((type) => type.id === roomTypeId);
  const datesAreWrong = Boolean(firstDay && lastDay && !nights);

  return (
    <div className="time-away" aria-label="New reservation">
      {activeTab === 'New booking' ? (
        <DeepModuleLayout className="time-away__split">
          <DeepModulePane variant="primary" className="time-away__pane time-away__pane--balances">
            <div className="time-away__tabs">
              <TopTab
                compact
                id="time-away-top-tab"
                activeTab={activeTab}
                items={['New booking', 'Past days']}
                onTabChange={setActiveTab}
                pillLayoutId="time-away-pill"
              />
            </div>

            <div className="deep-module-scroll-content thin-scrollbar time-away__scroll">
              <p className="time-away-column-notice">
                A booking stays pending until one night is paid. Then it can be confirmed.
              </p>

              <DeepModuleCard id="time-away-request-card" title="Book a room">
              <p className="time-away-hint">
                Pick the room type and dates, then find the guest or add a new one.
              </p>

              <form
                className="time-away-form"
                onSubmit={(event) => {
                  event.preventDefault();
                  if (requestIsComplete && onSubmitRequest) {
                    onSubmitRequest(draft);
                  }
                }}
              >
                <DeepModuleField id="time-away-type" label="Room type">
                  <span className="time-away-select">
                    <DeepModuleSelect
                      id="time-away-type"
                      value={roomTypeId}
                      onChange={(event) => setRoomTypeId(event.target.value)}
                    >
                      {model.roomTypes.map((type) => (
                        <option key={type.id} value={type.id}>
                          {type.displayName}
                        </option>
                      ))}
                    </DeepModuleSelect>
                    <ChevronDown aria-hidden="true" />
                  </span>
                </DeepModuleField>

                <div className="time-away-form__dates">
                  <DeepModuleField id="time-away-first-day" label="Check-in">
                    <DeepModuleInput
                      id="time-away-first-day"
                      type="date"
                      required
                      value={firstDay}
                      onChange={(event) => setFirstDay(event.target.value)}
                    />
                  </DeepModuleField>
                  <DeepModuleField id="time-away-last-day" label="Check-out">
                    <DeepModuleInput
                      id="time-away-last-day"
                      type="date"
                      required
                      value={lastDay}
                      onChange={(event) => setLastDay(event.target.value)}
                    />
                  </DeepModuleField>
                </div>

                <DeepModuleField id="time-away-reason" label="Guest">
                  <DeepModuleInput
                    id="time-away-reason"
                    type="text"
                    value={guest}
                    onChange={(event) => setGuest(event.target.value)}
                    placeholder="Name or phone number"
                  />
                </DeepModuleField>

                {chosenType ? (
                  <div
                    className={`time-away-balance-preview ${
                      datesAreWrong ? 'time-away-balance-preview--danger' : ''
                    }`}
                  >
                    <span>
                      {nights ? `${nightLabel(nights)}, total: ` : 'Per night: '}
                      <strong className="font-semibold tabular-nums">
                        {money(chosenType.pricePerNight * (nights ?? 1))}
                      </strong>
                    </span>
                    {datesAreWrong ? (
                      <span className="time-away-balance-preview__warning">
                        · Check-out must be after check-in.
                      </span>
                    ) : null}
                  </div>
                ) : null}

                <DeepModuleButton
                  type="submit"
                  variant="text"
                  className="time-away-form__submit"
                  disabled={!requestIsComplete || !onSubmitRequest}
                >
                  Create reservation
                </DeepModuleButton>
              </form>
            </DeepModuleCard>
          </div>
        </DeepModulePane>

        <DeepModulePane variant="secondary" className="time-away__pane time-away__pane--records">
          <div className="time-away-table-section__header">
              <h2 id="time-and-leave-title" className="time-away-table-section__title">
                Rooms and bookings
              </h2>
              <p className="time-away-table-section__subtitle">
                What is free tonight, prices, and new bookings.
              </p>
            </div>

            <div className="deep-module-scroll-content thin-scrollbar time-away__scroll">
              <div className="time-away-accordion">
                <h3 className="time-away-accordion__title">
                  <button
                    type="button"
                    id="time-away-attendance-toggle"
                    aria-expanded={isAttendanceOpen}
                    aria-controls="time-away-attendance-panel"
                    className="time-away-accordion__toggle"
                    onClick={() => setIsAttendanceOpen((open) => !open)}
                  >
                    <span>Free tonight</span>
                    <ChevronDown
                      className="time-away-accordion__icon"
                      aria-hidden="true"
                      data-open={isAttendanceOpen}
                    />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isAttendanceOpen ? (
                    <motion.div
                      key="attendance-panel"
                      id="time-away-attendance-panel"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <DeepModuleTable className="time-away-table time-away-table--attendance">
                        <colgroup>
                          <col style={{ width: '75%' }} />
                          <col style={{ width: '25%' }} />
                        </colgroup>
                        <thead className="sr-only">
                          <tr>
                            <th scope="col">Room type</th>
                            <th scope="col">Free tonight</th>
                          </tr>
                        </thead>
                        <tbody>
                          {model.roomTypes.map((type) => (
                            <tr key={type.id}>
                              <td>
                                <span className="time-away-table__primary">{type.displayName}</span>
                              </td>
                              <td className="time-away-table__number time-away-table__number--normal">
                                {type.freeTonight ? `${type.freeTonight} free` : 'Full'}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </DeepModuleTable>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>

              <div className="time-away-accordion">
                <h3 className="time-away-accordion__title">
                  <button
                    type="button"
                    id="time-away-balances-toggle"
                    aria-expanded={isBalancesOpen}
                    aria-controls="time-away-balances-panel"
                    className="time-away-accordion__toggle"
                    onClick={() => setIsBalancesOpen((open) => !open)}
                  >
                    <span>Prices</span>
                    <ChevronDown
                      className="time-away-accordion__icon"
                      aria-hidden="true"
                      data-open={isBalancesOpen}
                    />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isBalancesOpen ? (
                    <motion.div
                      key="balances-panel"
                      id="time-away-balances-panel"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <DeepModuleTable className="time-away-table time-away-table--attendance">
                        <colgroup>
                          <col style={{ width: '75%' }} />
                          <col style={{ width: '25%' }} />
                        </colgroup>
                        <thead className="sr-only">
                          <tr>
                            <th scope="col">Room type</th>
                            <th scope="col">Per night</th>
                          </tr>
                        </thead>
                        <tbody>
                          {model.roomTypes.map((type) => (
                            <tr key={type.id}>
                              <td>
                                <span className="time-away-table__primary">
                                  {type.displayName}
                                </span>
                                <span className="time-away-table__supporting">
                                  {type.rooms} rooms
                                </span>
                              </td>
                              <td className="time-away-table__number time-away-table__number--normal">
                                {money(type.pricePerNight)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </DeepModuleTable>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>

              <div className="time-away-accordion">
                <h3 className="time-away-accordion__title">
                  <button
                    type="button"
                    id="time-away-requests-toggle"
                    aria-expanded={isRequestsOpen}
                    aria-controls="time-away-requests-panel"
                    className="time-away-accordion__toggle"
                    onClick={() => setIsRequestsOpen((open) => !open)}
                  >
                    <span>New bookings</span>
                    <ChevronDown
                      className="time-away-accordion__icon"
                      aria-hidden="true"
                      data-open={isRequestsOpen}
                    />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isRequestsOpen ? (
                    <motion.div
                      key="requests-panel"
                      id="time-away-requests-panel"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      {model.requests.length > 0 ? (
                        <DeepModuleTable className="time-away-table time-away-table--attendance">
                          <colgroup>
                            <col style={{ width: '75%' }} />
                            <col style={{ width: '25%' }} />
                          </colgroup>
                          <thead className="sr-only">
                            <tr>
                              <th scope="col">Booking</th>
                              <th scope="col">Status</th>
                            </tr>
                          </thead>
                          <tbody>
                            {model.requests.map((request) => {
                              const dateSpan = formatNumericDate(request.firstDay, request.lastDay);

                              return (
                                <tr key={request.id}>
                                  <td>
                                    <span className="time-away-table__primary">
                                      {request.guest}, room {request.room}
                                    </span>
                                    <span className="time-away-table__supporting">
                                      {dateSpan}, {nightLabel(request.nights)}
                                    </span>
                                  </td>
                                  <td>
                                    <span className={`time-away-status time-away-status--${request.state}`}>
                                      <span className="time-away-status__dot" aria-hidden="true" />
                                      {STATE_LABEL[request.state]}
                                    </span>
                                      {request.state === 'requested' ? (
                                        <DeepModuleButton
                                          variant="text"
                                          type="button"
                                          className="time-away-request__withdraw"
                                          onClick={() => onWithdrawRequest?.(request)}
                                        >
                                          Cancel
                                        </DeepModuleButton>
                                      ) : null}
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </DeepModuleTable>
                      ) : (
                        <p className="time-away__empty">No new bookings.</p>
                      )}
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>

              <div className="time-away-accordion">
                <h3 className="time-away-accordion__title">
                  <button
                    type="button"
                    id="time-away-ledger-toggle"
                    aria-expanded={isLedgerOpen}
                    aria-controls="time-away-ledger-panel"
                    className="time-away-accordion__toggle"
                    onClick={() => setIsLedgerOpen((open) => !open)}
                  >
                    <span>Deposits received</span>
                    <ChevronDown
                      className="time-away-accordion__icon"
                      aria-hidden="true"
                      data-open={isLedgerOpen}
                    />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isLedgerOpen ? (
                    <motion.div
                      key="ledger-panel"
                      id="time-away-ledger-panel"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      {model.deposits.length > 0 ? (
                        <DeepModuleTable className="time-away-table time-away-table--attendance">
                          <colgroup>
                            <col style={{ width: '75%' }} />
                            <col style={{ width: '25%' }} />
                          </colgroup>
                          <thead className="sr-only">
                            <tr>
                              <th scope="col">Guest</th>
                              <th scope="col">Amount</th>
                            </tr>
                          </thead>
                          <tbody>
                            {model.deposits.map((deposit) => (
                              <tr key={deposit.id}>
                                <td>
                                  <span className="time-away-table__primary">
                                    {deposit.guest}
                                  </span>
                                  <span className="time-away-table__supporting">
                                    {deposit.method}, {formatNumericDate(deposit.receivedOn, deposit.receivedOn)}
                                  </span>
                                </td>
                                <td className="time-away-table__number time-away-table__number--normal">
                                  <span className="time-away-ledger__days is-positive">
                                    {money(deposit.amount)}
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </DeepModuleTable>
                      ) : (
                        <p className="time-away__empty">No deposits yet.</p>
                      )}
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            </div>
          </DeepModulePane>
        </DeepModuleLayout>
      ) : (
        <div className="time-away__history-pane">
          <div className="time-away__tabs time-away__tabs--history">
            <TopTab
              compact
              id="time-away-top-tab"
              activeTab={activeTab}
              items={['New booking', 'Past days']}
              onTabChange={setActiveTab}
              pillLayoutId="time-away-pill"
            />

            <div className="time-away-history__filter-group">
              <div
                role="tablist"
                aria-label="How many days to show"
                className="time-away-history__filter-tabs"
              >
                {(['7 days', '30 days', 'Custom'] as const).map((opt) => {
                  const isActive = historyFilter === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setHistoryFilter(opt)}
                      className={`time-away-history__filter-tab ${isActive ? 'is-active' : ''}`}
                    >
                      {isActive ? (
                        <SignaturePill layoutId="time-away-history-range-pill" />
                      ) : null}
                      <span className="relative z-[1]">{opt}</span>
                    </button>
                  );
                })}
              </div>

              {historyFilter === 'Custom' ? (
                <div className="time-away-history__custom-wrap">
                  <input
                    type="number"
                    min="1"
                    max="365"
                    value={customDays}
                    onChange={(e) => setCustomDays(e.target.value)}
                    className="time-away-history__custom-input"
                    placeholder="14"
                    aria-label="Enter custom number of days"
                  />
                  <span className="time-away-history__custom-unit">days</span>
                </div>
              ) : null}
            </div>
          </div>

          <div className="time-away-table-section">
            <p className="time-away-table-section__subtitle">
              Arrivals, departures, rooms taken, and money received each day.
            </p>

            <div className="time-away-history-table-wrap">
              <DeepModuleTable className="time-away-table time-away-table--history">
                <thead>
                  <tr>
                    <th scope="col">Day</th>
                    <th scope="col">Status</th>
                    <th scope="col">Arrived</th>
                    <th scope="col">Left</th>
                    <th scope="col">Rooms taken</th>
                    <th scope="col">Received</th>
                  </tr>
                </thead>
                <tbody>
                  {model.historyDays.slice(
                    0,
                    historyFilter === '7 days'
                      ? 7
                      : historyFilter === '30 days'
                        ? 30
                        : Math.max(1, Number.parseInt(customDays, 10) || 14),
                  ).map((day) => {
                    const status = dayStatus(day.taken);
                    return (
                      <tr key={day.id}>
                        <td className="time-away-table__primary font-normal">
                          {formatDayDate(day.date)}
                        </td>
                        <td>
                          <span className={`time-away-status time-away-status--${status.tone}`}>
                            <span className="time-away-status__dot" aria-hidden="true" />
                            {status.label}
                          </span>
                        </td>
                        <td className="time-away-table__number time-away-table__number--normal">
                          {day.arrived}
                        </td>
                        <td className="time-away-table__number time-away-table__number--normal">
                          {day.left}
                        </td>
                        <td className="time-away-table__number time-away-table__number--normal">
                          {day.taken} of {TOTAL_ROOMS}
                        </td>
                        <td className="time-away-table__number time-away-table__number--normal font-medium">
                          {money(day.received)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </DeepModuleTable>
            </div>

            <p className="time-away-history__provenance">
              Records start on 10 December 2026.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
