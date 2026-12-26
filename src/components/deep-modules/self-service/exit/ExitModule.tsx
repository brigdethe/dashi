import { DeepModuleCard, DeepModuleTable } from '../../DeepModulePrimitives';
import { EXIT_CASES } from './exitData';

const tone = (status: string) => status === 'OK' ? 'success' : status === 'Staying' ? 'active' : 'attention';

export function ExitModule({ cases = EXIT_CASES }: { cases?: typeof EXIT_CASES }) {
  const current = cases[0];

  return <div className="self-service-module exit-module">
    <DeepModuleCard id="exit-summary" title="Leaving today" variant="primary">
      <dl className="self-service-facts"><div><dt>Guests</dt><dd>{cases.filter((item) => item.isToday).length}</dd></div><div><dt>Past check-out</dt><dd>{cases.filter((item) => item.state.includes('late')).length}</dd></div><div><dt>Room checks left</dt><dd>{cases.flatMap((item) => item.tasks).filter((task) => task.status === 'Not checked').length}</dd></div></dl>
    </DeepModuleCard>
    <section className="self-service-section" aria-labelledby="exit-cases-title"><div className="self-service-section__header"><h2 id="exit-cases-title">Next to leave</h2><span>{cases.length} guests</span></div><DeepModuleTable className="self-service-table" emptyState={cases.length ? undefined : 'Nobody is due to leave.'} emptyColSpan={5}><thead><tr><th>Guest</th><th>Nights</th><th>Leaves</th><th>Still owes</th><th>Status</th></tr></thead><tbody>{cases.map((item) => <tr key={item.id}><td><span className="self-service-table__primary">{item.personName}</span><span className="self-service-table__supporting">{item.room}</span></td><td>{item.nights}</td><td>{item.leaves}</td><td>{item.owes}</td><td><span className={`self-service-status self-service-status--${tone(item.state)}`}>{item.state}</span></td></tr>)}</tbody></DeepModuleTable></section>
    {current ? <section className="self-service-section" aria-labelledby="exit-tasks-title"><div className="self-service-section__header"><h2 id="exit-tasks-title">Room check for {current.personName}</h2><span>{current.tasks.length} checks</span></div><DeepModuleTable className="self-service-table" emptyColSpan={3}><thead><tr><th>Check</th><th>Who checks</th><th>Status</th></tr></thead><tbody>{current.tasks.map((task) => <tr key={task.id}><td><span className="self-service-table__primary">{task.title}</span><span className="self-service-table__supporting">{task.detail}</span></td><td>{task.owner}</td><td><span className={`self-service-status self-service-status--${tone(task.status)}`}>{task.status}</span></td></tr>)}</tbody></DeepModuleTable></section> : null}
  </div>;
}
