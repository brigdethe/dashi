import type { ReactNode } from 'react';
import { DeepModuleCard, DeepModuleTable } from '../DeepModulePrimitives';
import { LEARNING_ADMIN_DATA, ONBOARDING_CASES, PEOPLE_DIRECTORY, PERFORMANCE_ADMIN_DATA, RECRUITMENT_DATA } from './peopleModuleData';

function tone(value: string) {
  const state = value.toLowerCase();
  if (state === 'ready' || state === 'available' || state.includes('confirmed') || state.includes('checked in') || state.includes('in the room')) return 'success';
  if (state.includes('not ready') || state.includes('out of service')) return 'danger';
  if (state.includes('pending') || state.includes('cleaning') || state.includes('cleaned')) return 'attention';
  return 'active';
}

function Status({ children }: { children: string }) {
  return <span className={`self-service-status self-service-status--${tone(children)}`}>{children}</span>;
}

function Section({ id, title, meta, children }: { id: string; title: string; meta?: string; children: ReactNode }) {
  return <section className="self-service-section" aria-labelledby={`${id}-title`}><div className="self-service-section__header"><h2 id={`${id}-title`}>{title}</h2>{meta ? <span>{meta}</span> : null}</div>{children}</section>;
}

export function CoreHrPeopleModule({ people = PEOPLE_DIRECTORY }: { people?: typeof PEOPLE_DIRECTORY }) {
  return <div className="self-service-module"><DeepModuleCard id="people-summary" title="Guests now" variant="primary"><dl className="self-service-facts"><div><dt>Guests shown</dt><dd>{people.length}</dd></div><div><dt>In the room</dt><dd>{people.filter((person) => person.status === 'In the room').length}</dd></div><div><dt>Arriving today</dt><dd>{people.filter((person) => person.status === 'Arriving today').length}</dd></div></dl></DeepModuleCard><Section id="people-records" title="Guest list" meta={`${people.length} shown`}><DeepModuleTable className="self-service-table" emptyState={people.length ? undefined : 'No guests to show.'} emptyColSpan={5}><thead><tr><th>Guest</th><th>Room</th><th>Room type</th><th>Arrived</th><th>Status</th></tr></thead><tbody>{people.map((person) => <tr key={person.id}><td><span className="self-service-table__primary">{person.name}</span><span className="self-service-table__supporting">{person.phone}</span></td><td>{person.room}</td><td>{person.type}</td><td>{person.arrived}</td><td><Status>{person.status}</Status></td></tr>)}</tbody></DeepModuleTable></Section></div>;
}

export function RecruitmentModule({ data = RECRUITMENT_DATA }: { data?: typeof RECRUITMENT_DATA }) {
  return <div className="self-service-module"><DeepModuleCard id="recruitment-summary" title="Reservations overview" variant="primary"><dl className="self-service-facts"><div><dt>Bookings</dt><dd>{data.totalBookings}</dd></div><div><dt>Pending</dt><dd>{data.stages.pending}</dd></div><div><dt>Confirmed</dt><dd>{data.stages.confirmed}</dd></div><div><dt>Checked in</dt><dd>{data.stages.checkedIn}</dd></div></dl></DeepModuleCard><Section id="recruitment-jobs" title="Room types" meta={`${data.roomTypes.length} shown`}><DeepModuleTable className="self-service-table" emptyState={data.roomTypes.length ? undefined : 'No room types yet.'} emptyColSpan={4}><thead><tr><th>Room type</th><th>Rooms</th><th>Free tonight</th><th>Per night</th></tr></thead><tbody>{data.roomTypes.map((type) => <tr key={type.id}><td><span className="self-service-table__primary">{type.name}</span><span className="self-service-table__supporting">{type.rooms}</span></td><td>{type.count}</td><td>{type.freeTonight || 'Full'}</td><td>{type.price}</td></tr>)}</tbody></DeepModuleTable></Section><Section id="recruitment-candidates" title="Bookings" meta={`${data.bookings.length} shown`}><DeepModuleTable className="self-service-table" emptyColSpan={4}><thead><tr><th>Guest</th><th>Room</th><th>Dates</th><th>Status</th></tr></thead><tbody>{data.bookings.map((booking) => <tr key={booking.id}><td><span className="self-service-table__primary">{booking.name}</span><span className="self-service-table__supporting">{booking.source}</span></td><td>{booking.room}</td><td>{booking.dates}</td><td><Status>{booking.stage}</Status></td></tr>)}</tbody></DeepModuleTable></Section></div>;
}

export function OnboardingAdminModule({ cases = ONBOARDING_CASES }: { cases?: typeof ONBOARDING_CASES }) {
  const open = cases.filter((item) => !['Checked in', 'Cancelled', 'No-show'].includes(item.state));
  return <div className="self-service-module"><DeepModuleCard id="onboarding-summary" title="Still to arrive" variant="primary"><dl className="self-service-facts"><div><dt>Guests</dt><dd>{open.length}</dd></div><div><dt>Not ready</dt><dd>{open.filter((item) => item.completed < item.total).length}</dd></div><div><dt>Checks done</dt><dd>{open.reduce((sum, item) => sum + item.completed, 0)}/{open.reduce((sum, item) => sum + item.total, 0)}</dd></div></dl></DeepModuleCard><Section id="onboarding-cases" title="Arrivals today" meta={`${cases.length} shown`}><DeepModuleTable className="self-service-table" emptyState={cases.length ? undefined : 'Nobody is due today.'} emptyColSpan={6}><thead><tr><th>Guest</th><th>Room</th><th>Checks</th><th>Waiting on</th><th>Deposit</th><th>Status</th></tr></thead><tbody>{cases.map((item) => <tr key={item.id}><td className="self-service-table__primary">{item.person}</td><td>{item.room}</td><td>{item.completed}/{item.total}</td><td>{item.waitingOn}</td><td>{item.deposit}</td><td><Status>{item.state}</Status></td></tr>)}</tbody></DeepModuleTable></Section></div>;
}

export function PerformanceManagementModule({ data = PERFORMANCE_ADMIN_DATA }: { data?: typeof PERFORMANCE_ADMIN_DATA }) {
  return <div className="self-service-module"><DeepModuleCard id="performance-admin-summary" title="Money owed" variant="primary"><dl className="self-service-facts"><div><dt>Total</dt><dd>{data.total}</dd></div><div><dt>Stays</dt><dd>{data.stays.length}</dd></div><div><dt>In the room now</dt><dd>{data.stays.filter((stay) => stay.stage === 'In the room').length}</dd></div></dl></DeepModuleCard><Section id="performance-queue" title="Who still owes" meta={`${data.stays.length} stays`}><DeepModuleTable className="self-service-table" emptyState={data.stays.length ? undefined : 'Nobody owes anything.'} emptyColSpan={3}><thead><tr><th>Guest</th><th>Stay</th><th>Still owes</th></tr></thead><tbody>{data.stays.map((stay) => <tr key={stay.id}><td><span className="self-service-table__primary">{stay.guest}</span><span className="self-service-table__supporting">Room {stay.room}</span></td><td><Status>{stay.stage}</Status></td><td>{stay.owes}</td></tr>)}</tbody></DeepModuleTable></Section></div>;
}

export function LearningDevelopmentModule({ data = LEARNING_ADMIN_DATA }: { data?: typeof LEARNING_ADMIN_DATA }) {
  const inState = (state: string) => data.rooms.filter((room) => room.state === state).length;
  return <div className="self-service-module"><DeepModuleCard id="learning-admin-summary" title="Rooms now" variant="primary"><dl className="self-service-facts"><div><dt>Rooms</dt><dd>{data.rooms.length}</dd></div><div><dt>Occupied</dt><dd>{inState('Occupied')}</dd></div><div><dt>Occupancy</dt><dd>{data.occupancy}%</dd></div><div><dt>Available</dt><dd>{inState('Available')}</dd></div></dl></DeepModuleCard><Section id="learning-compliance" title="Rooms by type"><DeepModuleTable className="self-service-table" emptyColSpan={4}><thead><tr><th>Room type</th><th>Available</th><th>Occupied</th><th>Not ready</th></tr></thead><tbody>{data.types.map((item) => <tr key={item.id}><td className="self-service-table__primary">{item.name}</td><td>{item.available}</td><td>{item.occupied}</td><td>{item.notReady}</td></tr>)}</tbody></DeepModuleTable></Section><Section id="learning-providers" title="All rooms" meta={`${data.rooms.length} shown`}><DeepModuleTable className="self-service-table" emptyColSpan={4}><thead><tr><th>Room</th><th>Type</th><th>Guest</th><th>Status</th></tr></thead><tbody>{data.rooms.map((room) => <tr key={room.no}><td className="self-service-table__primary">{room.no}</td><td>{room.type}</td><td>{room.guest || 'Nobody'}</td><td><Status>{room.state}</Status></td></tr>)}</tbody></DeepModuleTable></Section></div>;
}
