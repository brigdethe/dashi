import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import {
  DeepModuleButton,
  DeepModuleSection,
  DeepModuleLayout,
  DeepModulePane,
  DeepModuleTable,
} from '../DeepModulePrimitives';
import { CONTINUE_JOINING_DATA } from './continueJoiningData';
import type { ContinueJoiningModuleProps, JoiningTask } from './continueJoiningTypes';

const contactKind = {
  buddy: 'Maintenance',
  future_manager: 'Receptionist, on shift',
  report_to: 'Manager',
  sponsor: 'Sponsor',
  team_contact: 'Team contact',
};

const stateLabel: Record<JoiningTask['state'], string> = {
  blocked: 'Waiting',
  ready: 'To do',
  in_progress: 'In progress',
  awaiting_evidence: 'Waiting for proof',
  completed: 'Done',
  cancelled: 'Cancelled',
};

function formatNumericDate(rawDate?: string): string {
  if (!rawDate) return '—';
  const parsed = new Date(rawDate);
  if (!isNaN(parsed.getTime())) {
    const day = String(parsed.getDate()).padStart(2, '0');
    const month = String(parsed.getMonth() + 1).padStart(2, '0');
    const year = parsed.getFullYear();
    return `${day}/${month}/${year}`;
  }
  return rawDate;
}

export function ContinueJoiningModule({
  data = CONTINUE_JOINING_DATA,
  onOpenTask,
  onAddCalendar,
  onAskForHelp,
}: ContinueJoiningModuleProps) {
  const [isProgressOpen, setIsProgressOpen] = useState(true);
  const [isContactsOpen, setIsContactsOpen] = useState(true);

  const upcoming = data.tasks.filter(
    (task) => task.id !== data.nextAction?.id && task.state !== 'cancelled' && !task.waived,
  );

  return (
    <DeepModuleLayout className="continue-joining-split" aria-label="Check in a guest">
      <DeepModulePane variant="primary" className="continue-joining-pane continue-joining-pane--primary">
        <div className="deep-module-scroll-content thin-scrollbar continue-joining__scroll">
          <DeepModuleSection
            id="joining-next-step"
            title="Next step"
            action={
              data.nextAction ? (
                <DeepModuleButton
                  variant="text"
                  className="joining-link"
                  disabled={!onOpenTask}
                  onClick={() => onOpenTask?.(data.nextAction!)}
                >
                  Open step
                </DeepModuleButton>
              ) : undefined
            }
          >
            {data.nextAction ? (
              <div className="space-y-2.5 text-[12.5px]">
                <div className="border-b border-[var(--brand)]/10 pb-2 dark:border-white/10">
                  <h3 className="font-[550] text-[#111111] dark:text-[#F3F4F6] text-[13px] leading-snug">
                    {data.nextAction.title}
                  </h3>
                  <p className="mt-1 text-[#555555] dark:text-[#9CA3AF] text-[12px] leading-relaxed">
                    {data.nextAction.description}
                  </p>
                </div>
                <div className="flex items-center justify-between border-b border-[var(--brand)]/10 pb-2 dark:border-white/10">
                  <span className="text-[#555555] dark:text-[#9CA3AF]">Due</span>
                  <span className="font-[550] text-[#111111] dark:text-[#F3F4F6]">
                    {formatNumericDate(data.nextAction.dueAt)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#555555] dark:text-[#9CA3AF]">When</span>
                  <span
                    className={`font-[550] ${
                      data.nextAction.blocking
                        ? 'text-[var(--brand)] dark:text-[var(--brand-bright)]'
                        : 'text-[#737373] dark:text-[#9CA3AF]'
                    }`}
                  >
                    {data.nextAction.blocking
                      ? 'Needed before check-in'
                      : 'Not needed before check-in'}
                  </span>
                </div>
              </div>
            ) : (
              <p className="text-[12.5px] text-[#737373] dark:text-[#9CA3AF]">Nothing left to do.</p>
            )}
          </DeepModuleSection>

          {data.firstDay ? (
            <section className="joining-first-day-section" aria-labelledby="joining-first-day-title">
              <div className="joining-section__header">
                <h2 id="joining-first-day-title" className="joining-section__title">
                  The stay
                </h2>
                {onAddCalendar ? (
                  <DeepModuleButton
                    variant="text"
                    className="joining-link"
                    disabled={!onAddCalendar}
                    onClick={() => onAddCalendar(data.firstDay!)}
                  >
                    Add to calendar
                  </DeepModuleButton>
                ) : null}
              </div>

              <DeepModuleTable className="joining-table joining-table--first-day">
                <colgroup>
                  <col style={{ width: '25%' }} />
                  <col style={{ width: '75%' }} />
                </colgroup>
                <thead className="sr-only">
                  <tr>
                    <th scope="col">Fact</th>
                    <th scope="col">Detail</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="joining-table__primary">Arrives</td>
                    <td>{data.firstDay.startsAt}</td>
                  </tr>
                  {data.firstDay.location ? (
                    <tr>
                      <td className="joining-table__primary">Room</td>
                      <td>{data.firstDay.location}</td>
                    </tr>
                  ) : null}
                  <tr>
                    <td className="joining-table__primary">Leaves</td>
                    <td>{data.firstDay.instructions}</td>
                  </tr>
                  {data.firstDay.dressCode ? (
                    <tr>
                      <td className="joining-table__primary">Price</td>
                      <td>{data.firstDay.dressCode}</td>
                    </tr>
                  ) : null}
                </tbody>
              </DeepModuleTable>
            </section>
          ) : null}
        </div>
      </DeepModulePane>

      <DeepModulePane variant="secondary" className="continue-joining-pane continue-joining-pane--secondary">
        <div className="joining-table-section__header">
          <h2 id="joining-milestones-title" className="joining-table-section__title">
            Kofi Larbi
          </h2>
          <p className="joining-table-section__subtitle">
            What is done, what is left, and who can help.
          </p>
        </div>

        <div className="joining-accordions">
          <div className="joining-accordion">
            <h3 className="joining-accordion__title">
              <button
                type="button"
                id="joining-progress-toggle"
                aria-expanded={isProgressOpen}
                aria-controls="joining-progress-panel"
                className="joining-accordion__toggle"
                onClick={() => setIsProgressOpen((open) => !open)}
              >
                <span>Checks before the key</span>
                <ChevronDown
                  className="joining-accordion__icon"
                  aria-hidden="true"
                  data-open={isProgressOpen}
                />
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isProgressOpen ? (
                <motion.div
                  key="progress-panel"
                  id="joining-progress-panel"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden pt-1"
                >
                  <div className="flex items-baseline justify-between gap-3 mb-1.5">
                    <span className="text-[12px] text-[var(--beacon-color-text-secondary)]">
                      {data.requiredCompleted} of {data.requiredTotal} checks done
                    </span>
                  </div>
                  <div
                    className="joining-progress mb-2.5"
                    role="progressbar"
                    aria-valuemin={0}
                    aria-valuemax={data.requiredTotal}
                    aria-valuenow={data.requiredCompleted}
                    aria-label="Checks done"
                  >
                    <span
                      style={{
                        width: `${data.requiredTotal ? (data.requiredCompleted / data.requiredTotal) * 100 : 0}%`,
                      }}
                    />
                  </div>

                  <DeepModuleTable
                    className="joining-table"
                    emptyState={upcoming.length === 0 ? 'No checks left.' : undefined}
                    emptyColSpan={2}
                  >
                    <colgroup>
                      <col style={{ width: '75%' }} />
                      <col style={{ width: '25%' }} />
                    </colgroup>
                    <thead className="sr-only">
                      <tr>
                        <th scope="col">Task</th>
                        <th scope="col">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {upcoming.map((task) => (
                        <tr key={task.id}>
                          <td>
                            <span className="joining-table__primary">{task.title}</span>
                            <span className="joining-table__supporting">{task.stageName}</span>
                          </td>
                          <td>
                            <span className={`joining-status joining-status--${task.state}`}>
                              {stateLabel[task.state]}
                            </span>
                            <span className="joining-table__supporting">
                              {formatNumericDate(task.dueAt)}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </DeepModuleTable>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>

          <div className="joining-accordion">
            <h3 className="joining-accordion__title">
              <button
                type="button"
                id="joining-contacts-toggle"
                aria-expanded={isContactsOpen}
                aria-controls="joining-contacts-panel"
                className="joining-accordion__toggle"
                onClick={() => setIsContactsOpen((open) => !open)}
              >
                <span>Who can help</span>
                <ChevronDown
                  className="joining-accordion__icon"
                  aria-hidden="true"
                  data-open={isContactsOpen}
                />
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isContactsOpen ? (
                <motion.div
                  key="contacts-panel"
                  id="joining-contacts-panel"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden pt-1"
                >
                  <DeepModuleTable
                    className="joining-table joining-table--contacts"
                    emptyState={data.contacts.length === 0 ? 'Nobody is on shift.' : undefined}
                    emptyColSpan={2}
                  >
                    <colgroup>
                      <col style={{ width: '75%' }} />
                      <col style={{ width: '25%' }} />
                    </colgroup>
                    <thead className="sr-only">
                      <tr>
                        <th scope="col">Contact</th>
                        <th scope="col">Support</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.contacts.map((contact) => (
                        <tr key={contact.personId}>
                          <td>
                            <span className="joining-table__primary">{contact.personName}</span>
                            <span className="joining-table__supporting">
                              {contactKind[contact.kind] ?? contact.kind}
                            </span>
                          </td>
                          <td>
                            <span className="joining-table__supporting">
                              {contact.introduction}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </DeepModuleTable>

                  {onAskForHelp ? (
                    <div className="mt-3">
                      <DeepModuleButton
                        variant="text"
                        className="joining-link"
                        disabled={!onAskForHelp}
                        onClick={onAskForHelp}
                      >
                        Ask for help
                      </DeepModuleButton>
                    </div>
                  ) : null}
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </div>
      </DeepModulePane>
    </DeepModuleLayout>
  );
}
