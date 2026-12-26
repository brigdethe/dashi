import type { ReactNode } from 'react';
import { DeepModuleButton, DeepModuleCard, DeepModuleTable } from '../DeepModulePrimitives';
import {
  CAREER_ROLES,
  COMPANY_DATA,
  CRITICAL_POSITIONS,
  ASSET_DATA,
  CLEANING_QUEUE,
  REQUEST_DATA,
  LEARNING_DATA,
  PERFORMANCE_DATA,
  type AccessAssignment,
  type AssetAssignment,
  type CareerRole,
  type CleaningJob,
  type CriticalPosition,
  type LearningRecord,
  type OrganisationUnit,
  type PerformanceObjective,
  type ServiceRequest,
} from './serviceModuleData';

function tone(status: string) {
  const value = status.toLowerCase();
  if (value.includes('complete') || value.includes('verified') || value.includes('resolved')) return 'success';
  if (value.includes('ready') || value.includes('progress') || value.includes('track') || value.includes('open')) return 'active';
  if (value.includes('blocked') || value.includes('refused')) return 'danger';
  if (value.includes('waiting') || value.includes('cleaned')) return 'attention';
  return 'neutral';
}

function Status({ children }: { children: string }) {
  return <span className={`self-service-status self-service-status--${tone(children)}`}>{children}</span>;
}

function Section({ id, title, meta, children }: { id: string; title: string; meta?: string; children: ReactNode }) {
  return <section className="self-service-section" aria-labelledby={`${id}-title`}><div className="self-service-section__header"><h2 id={`${id}-title`}>{title}</h2>{meta ? <span>{meta}</span> : null}</div>{children}</section>;
}

export function CareerOpportunitiesModule({ roles = CAREER_ROLES, onOpenRole }: { roles?: CareerRole[]; onOpenRole?: (role: CareerRole) => void }) {
  return <div className="self-service-module"><Section id="career-opportunities" title="Free tonight" meta={`${roles.length} rooms`}><DeepModuleTable className="self-service-table" emptyState={roles.length ? undefined : 'No rooms are free tonight.'} emptyColSpan={5}><thead><tr><th>Room</th><th>Per night</th><th>Free until</th><th>Room is</th><th /></tr></thead><tbody>{roles.map((role) => <tr key={role.id}><td><span className="self-service-table__primary">{role.room}</span><span className="self-service-table__supporting">{role.type}</span></td><td>{role.price}</td><td>{role.freeUntil}</td><td><Status>{role.ready}</Status></td><td><button className="self-service-link" type="button" disabled={!onOpenRole} onClick={() => onOpenRole?.(role)}>Check in</button></td></tr>)}</tbody></DeepModuleTable></Section></div>;
}

export function LearningGrowthModule({ learning = LEARNING_DATA, queue = CLEANING_QUEUE, onContinue }: { learning?: LearningRecord; queue?: CleaningJob[]; onContinue?: (learning: LearningRecord) => void }) {
  return <div className="self-service-module"><DeepModuleCard id="current-learning" title="Being cleaned now" variant="primary" action={<DeepModuleButton variant="text" className="self-service-link" disabled={!onContinue} onClick={() => onContinue?.(learning)}>Mark as clean</DeepModuleButton>}><dl className="self-service-facts"><div><dt>Room</dt><dd>{learning.room}, {learning.type}</dd></div><div><dt>Cleaned by</dt><dd>{learning.cleaner}</dd></div><div><dt>Needed for</dt><dd>{learning.neededFor}</dd></div><div><dt>Progress</dt><dd>{learning.progress}% complete</dd></div><div><dt>Status</dt><dd><Status>{learning.status}</Status></dd></div></dl></DeepModuleCard><Section id="learning-lessons" title="Cleaning steps"><DeepModuleTable className="self-service-table"><thead><tr><th>Step</th><th>Time</th><th>Status</th></tr></thead><tbody>{learning.steps.map((step) => <tr key={step.id}><td className="self-service-table__primary">{step.title}</td><td>{step.durationMinutes} minutes</td><td><Status>{step.status}</Status></td></tr>)}</tbody></DeepModuleTable></Section><Section id="learning-opportunities" title="Next to clean" meta={`${learning.waitingForCheck} finished cleans to check`}><DeepModuleTable className="self-service-table" emptyState={queue.length ? undefined : 'No other rooms need cleaning.'} emptyColSpan={4}><thead><tr><th>Room</th><th>Type</th><th>Needed for</th><th>Status</th></tr></thead><tbody>{queue.map((job) => <tr key={job.id}><td className="self-service-table__primary">{job.room}</td><td>{job.type}</td><td>{job.neededFor}</td><td><Status>{job.status}</Status></td></tr>)}</tbody></DeepModuleTable></Section></div>;
}

export function CareerSuccessionModule({ positions = CRITICAL_POSITIONS }: { positions?: CriticalPosition[] }) {
  return <div className="self-service-module"><Section id="critical-positions" title="Items found" meta={`${positions.length} ${positions.length === 1 ? 'item' : 'items'}`}><DeepModuleTable className="self-service-table" emptyState={positions.length ? undefined : 'Nothing has been found.'} emptyColSpan={5}><thead><tr><th>Item</th><th>Found in</th><th>Found by</th><th>Kept at</th><th>Status</th></tr></thead><tbody>{positions.map((position) => <tr key={position.id}><td><span className="self-service-table__primary">{position.item}</span><span className="self-service-table__supporting">{position.foundOn}</span></td><td>{position.foundIn}</td><td>{position.foundBy}</td><td>{position.kept}</td><td><Status>{position.status}</Status></td></tr>)}</tbody></DeepModuleTable></Section><p className="self-service-note">Items stay on this list until the owner collects them.</p></div>;
}

export function AssetsAccessModule({ assets = ASSET_DATA.assets, access = ASSET_DATA.access }: { assets?: AssetAssignment[]; access?: AccessAssignment[] }) {
  return <div className="self-service-module"><Section id="assigned-assets" title="Repairs" meta={`${assets.length} open`}><DeepModuleTable className="self-service-table" emptyState={assets.length ? undefined : 'Nothing needs fixing.'} emptyColSpan={4}><thead><tr><th>Problem</th><th>Room</th><th>With</th><th>Status</th></tr></thead><tbody>{assets.map((item) => <tr key={item.id}><td><span className="self-service-table__primary">{item.problem}</span><span className="self-service-table__supporting">{item.priority} priority</span></td><td>{item.room}</td><td>{item.assignedTo}</td><td><Status>{item.status}</Status></td></tr>)}</tbody></DeepModuleTable></Section>{access.length ? <Section id="assigned-access" title="Contractors"><DeepModuleTable className="self-service-table" emptyColSpan={4}><thead><tr><th>Name</th><th>Work</th><th>Phone</th><th>Status</th></tr></thead><tbody>{access.map((item) => <tr key={item.id}><td className="self-service-table__primary">{item.name}</td><td>{item.work}</td><td>{item.phone}</td><td><Status>{item.status}</Status></td></tr>)}</tbody></DeepModuleTable></Section> : null}</div>;
}

export function HelpRequestsModule({ requests = REQUEST_DATA, onNewRequest }: { requests?: ServiceRequest[]; onNewRequest?: () => void }) {
  return <div className="self-service-module"><Section id="help-requests" title="Guest requests" meta={`${requests.length} shown`}><DeepModuleTable className="self-service-table" emptyState={requests.length ? undefined : 'No room requests waiting.'} emptyColSpan={4}><thead><tr><th>Request</th><th>Who handles it</th><th>Asked</th><th>Status</th></tr></thead><tbody>{requests.map((item) => <tr key={item.id}><td><span className="self-service-table__primary">{item.subject}</span><span className="self-service-table__supporting">{item.room}</span></td><td>{item.category}</td><td>{item.createdAt}</td><td><Status>{item.status}</Status></td></tr>)}</tbody></DeepModuleTable></Section><DeepModuleButton variant="text" className="self-service-link" disabled={!onNewRequest} onClick={onNewRequest}>New request</DeepModuleButton></div>;
}

export function PerformanceModule({ data = PERFORMANCE_DATA, onOpenAppraisal }: { data?: { task: string; priority: string; assignedTo: string; status: string; tasks: PerformanceObjective[] }; onOpenAppraisal?: () => void }) {
  return <div className="self-service-module"><DeepModuleCard id="performance-cycle" title="Do this first" variant="primary" action={<DeepModuleButton variant="text" className="self-service-link" disabled={!onOpenAppraisal} onClick={onOpenAppraisal}>Give to someone</DeepModuleButton>}><dl className="self-service-facts"><div><dt>Task</dt><dd>{data.task}</dd></div><div><dt>Priority</dt><dd>{data.priority}</dd></div><div><dt>With</dt><dd>{data.assignedTo}</dd></div><div><dt>Status</dt><dd><Status>{data.status}</Status></dd></div></dl></DeepModuleCard><Section id="performance-objectives" title="All tasks" meta={`${data.tasks.length} open`}><DeepModuleTable className="self-service-table" emptyState={data.tasks.length ? undefined : 'No tasks left.'} emptyColSpan={4}><thead><tr><th>Task</th><th>Priority</th><th>With</th><th>Due</th></tr></thead><tbody>{data.tasks.map((item) => <tr key={item.id}><td className="self-service-table__primary">{item.task}</td><td>{item.priority}</td><td>{item.assignedTo}</td><td>{item.due}</td></tr>)}</tbody></DeepModuleTable></Section></div>;
}

function UnitsTable({ items, valueLabel }: { items: OrganisationUnit[]; valueLabel: string }) { return <DeepModuleTable className="self-service-table" emptyState={items.length ? undefined : 'Nothing set yet.'} emptyColSpan={2}><thead><tr><th>Name</th><th>{valueLabel}</th></tr></thead><tbody>{items.map((item) => <tr key={item.id}><td className="self-service-table__primary">{item.name}</td><td>{item.value}</td></tr>)}</tbody></DeepModuleTable>; }
export function CompanyHubModule({ data = COMPANY_DATA }: { data?: typeof COMPANY_DATA }) {
  return <div className="self-service-module"><DeepModuleCard id="company-structure" title="Hotel details" variant="primary"><dl className="self-service-facts"><div><dt>Hotel</dt><dd>{data.hotel}</dd></div><div><dt>Country</dt><dd>{data.country}</dd></div><div><dt>Currency</dt><dd>{data.currency}</dd></div><div><dt>Time zone</dt><dd>{data.timeZone}</dd></div></dl></DeepModuleCard><Section id="company-rules" title="Hotel rules"><UnitsTable items={data.rules} valueLabel="Setting" /></Section><Section id="company-departments" title="Room types and prices"><UnitsTable items={data.roomTypes} valueLabel="Per night" /></Section></div>;
}
