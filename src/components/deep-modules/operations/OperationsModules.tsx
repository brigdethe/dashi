import { useState, type ReactNode } from 'react';
import { DeepModuleButton, DeepModuleCard, DeepModuleField, DeepModuleSelect, DeepModuleTable } from '../DeepModulePrimitives';
import { ANALYTICS_METRICS, ANALYTICS_VIEWS, PAYROLL_RUNS, POLICY_LIFECYCLE, POLICY_OUTCOMES, REPORT_SUBJECTS, ROOM_TYPE_NIGHTS, SAVED_REPORTS } from './operationsModuleData';
import { SkillsSection } from '../check-details/overview/SkillsPerformanceSections';

function tone(value: string) {
  const state = value.toLowerCase();
  if (state.includes('approved') || state.includes('ready') || state.includes('done')) return 'success';
  if (state.includes('draft') || state.includes('now')) return 'attention';
  return 'active';
}

function Status({ children }: { children: string }) {
  return <span className={`self-service-status self-service-status--${tone(children)}`}>{children}</span>;
}

function Section({ id, title, meta, children }: { id: string; title: string; meta?: string; children: ReactNode }) {
  return <section className="self-service-section" aria-labelledby={`${id}-title`}><div className="self-service-section__header"><h2 id={`${id}-title`}>{title}</h2>{meta ? <span>{meta}</span> : null}</div>{children}</section>;
}

export function PayrollOperationsModule() {
  const current = PAYROLL_RUNS[0];
  return <div className="self-service-module"><DeepModuleCard id="payroll-current" title={`Now: ${current.code}`} variant="primary" action={<DeepModuleButton variant="text" className="self-service-link" disabled>Check this run</DeepModuleButton>}><dl className="self-service-facts"><div><dt>Period</dt><dd>{current.period}</dd></div><div><dt>Staff</dt><dd>{current.people}</dd></div><div><dt>Status</dt><dd><Status>{current.status}</Status></dd></div><div><dt>Note</dt><dd>{current.note}</dd></div></dl></DeepModuleCard><p className="self-service-note">Sample figures. Tax and SSNIT amounts are not worked out here.</p><Section id="payroll-runs" title="Pay runs" meta={`${PAYROLL_RUNS.length} shown`}><DeepModuleTable className="self-service-table" emptyColSpan={5}><thead><tr><th>Month</th><th>Days</th><th>Type</th><th>Staff</th><th>Status</th></tr></thead><tbody>{PAYROLL_RUNS.map((run) => <tr key={run.id}><td><span className="self-service-table__primary">{run.code}</span><span className="self-service-table__supporting">{run.note}</span></td><td>{run.period}</td><td>{run.type}</td><td>{run.people}</td><td><Status>{run.status}</Status></td></tr>)}</tbody></DeepModuleTable></Section></div>;
}

export function ReportWriterModule() {
  return <div className="self-service-module"><DeepModuleCard id="report-summary" title="Your reports" variant="primary" action={<DeepModuleButton variant="text" className="self-service-link" disabled>Build report</DeepModuleButton>}><dl className="self-service-facts"><div><dt>Saved reports</dt><dd>{SAVED_REPORTS.length}</dd></div><div><dt>Subjects</dt><dd>{REPORT_SUBJECTS.length}</dd></div><div><dt>Last updated</dt><dd>25 Dec, 19:00</dd></div></dl></DeepModuleCard><Section id="report-library" title="Saved reports" meta={`${SAVED_REPORTS.length} reports`}><DeepModuleTable className="self-service-table" emptyColSpan={4}><thead><tr><th>Report</th><th>Subject</th><th>Period</th><th>Status</th></tr></thead><tbody>{SAVED_REPORTS.map((report) => <tr key={report.id}><td><span className="self-service-table__primary">{report.name}</span><span className="self-service-table__supporting">{report.format} · updated {report.freshness}</span></td><td>{report.subject}</td><td>{report.period}</td><td><Status>{report.status}</Status></td></tr>)}</tbody></DeepModuleTable></Section><Section id="report-subjects" title="What each subject covers"><DeepModuleTable className="self-service-table" emptyColSpan={2}><thead><tr><th>Subject</th><th>What it shows</th></tr></thead><tbody>{REPORT_SUBJECTS.map((subject) => <tr key={subject.id}><td className="self-service-table__primary">{subject.name}</td><td>{subject.description}<span className="self-service-table__supporting">{subject.limitation}</span></td></tr>)}</tbody></DeepModuleTable></Section></div>;
}

export function AnalyticsOperationsModule() {
  return <div className="self-service-module"><Section id="analytics-definitions" title="The hotel now"><DeepModuleTable className="self-service-table" emptyColSpan={3}><thead><tr><th>Number</th><th>Now</th><th>Meaning</th></tr></thead><tbody>{ANALYTICS_METRICS.map((metric) => <tr key={metric.id}><td className="self-service-table__primary">{metric.name}</td><td className="self-service-table__number">{metric.value}</td><td>{metric.definition}</td></tr>)}</tbody></DeepModuleTable></Section><SkillsSection assessments={ROOM_TYPE_NIGHTS} averageImprovement="Full tonight: Junior Suite" /><Section id="analytics-views" title="Money received, last 30 days"><DeepModuleTable className="self-service-table" emptyColSpan={3}><thead><tr><th>Dates</th><th>Received</th><th>Covers</th></tr></thead><tbody>{ANALYTICS_VIEWS.map((view) => <tr key={view.id}><td className="self-service-table__primary">{view.name}</td><td>{view.view}</td><td>{view.detail}</td></tr>)}</tbody></DeepModuleTable></Section></div>;
}

export function PolicyStudioModule() {
  const [after, setAfter] = useState('12:00');
  const [target, setTarget] = useState('Everyone');
  const [outcome, setOutcome] = useState('notify');
  const [threshold, setThreshold] = useState('2');
  const outcomeLabel = POLICY_OUTCOMES.find((item) => item.id === outcome)?.label ?? POLICY_OUTCOMES[0].label;
  return <div className="self-service-module"><DeepModuleCard id="policy-builder" title="Late check-out rule" variant="primary"><p className="self-service-copy">Answer four questions, then read the rule before it starts.</p><div className="operations-fields"><DeepModuleField id="policy-after" label="What should count as late?"><DeepModuleSelect id="policy-after" value={after} onChange={(event) => setAfter(event.target.value)}>{['12:00', '12:30', '13:00', '14:00'].map((time) => <option key={time} value={time}>After {time}</option>)}</DeepModuleSelect></DeepModuleField><DeepModuleField id="policy-target" label="Which rooms does this apply to?"><DeepModuleSelect id="policy-target" value={target} onChange={(event) => setTarget(event.target.value)}>{['Everyone', 'Junior Suite', 'Standard', 'Master'].map((group) => <option key={group} value={group}>{group === 'Everyone' ? 'Every room' : `${group} rooms`}</option>)}</DeepModuleSelect></DeepModuleField><DeepModuleField id="policy-outcome" label="What happens first?"><DeepModuleSelect id="policy-outcome" value={outcome} onChange={(event) => setOutcome(event.target.value)}>{POLICY_OUTCOMES.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}</DeepModuleSelect></DeepModuleField><DeepModuleField id="policy-threshold" label="When should a manager decide what to charge?"><DeepModuleSelect id="policy-threshold" value={threshold} onChange={(event) => setThreshold(event.target.value)}>{['1', '2', '3', '4'].map((value) => <option key={value} value={value}>After {value} {value === '1' ? 'hour' : 'hours'}</option>)}</DeepModuleSelect></DeepModuleField></div><dl className="self-service-facts operations-policy-summary"><div><dt>The rule</dt><dd>A guest still in {target === 'Everyone' ? 'any room' : `a ${target} room`} after {after} is marked late. {outcomeLabel}. After {threshold} {threshold === '1' ? 'hour' : 'hours'}, a manager decides what to charge.</dd></div><div><dt>Charges</dt><dd>Nothing is charged automatically. A person always decides.</dd></div></dl></DeepModuleCard><Section id="policy-lifecycle" title="Before the rule starts"><DeepModuleTable className="self-service-table" emptyColSpan={2}><thead><tr><th>Step</th><th>Status</th></tr></thead><tbody>{POLICY_LIFECYCLE.map((stage, index) => <tr key={stage}><td className="self-service-table__primary">{stage}</td><td><Status>{index === 0 ? 'Now' : 'Not started'}</Status></td></tr>)}</tbody></DeepModuleTable></Section><p className="self-service-note">Changing the rule later does not change stays that are already over.</p></div>;
}
