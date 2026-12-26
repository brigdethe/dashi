import { useState, type ReactNode } from 'react';
import { BookingTimeline } from '../../charts/hotel/BookingTimeline';
import { OwedTreemap } from '../../charts/hotel/OwedTreemap';
import { RoomStatusRing } from '../../charts/hotel/RoomStatusRing';
import { StepMeter } from '../../charts/hotel/StepMeter';
import { SignaturePill } from '../../common/SignaturePill';
import { DeepModuleSection, DeepModuleTable } from '../DeepModulePrimitives';
import { HOTEL_NOW, LEARNING_ADMIN_DATA, ONBOARDING_CASES, PEOPLE_DIRECTORY, PERFORMANCE_ADMIN_DATA, RECRUITMENT_DATA } from './peopleModuleData';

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
  return <div className="self-service-module"><Section id="people-records" title="Guest list" meta={`${people.length} shown`}><DeepModuleTable className="self-service-table" emptyState={people.length ? undefined : 'No guests to show.'} emptyColSpan={5}><thead><tr><th>Guest</th><th>Room</th><th>Room type</th><th>Arrived</th><th>Status</th></tr></thead><tbody>{people.map((person) => <tr key={person.id}><td><span className="self-service-table__primary">{person.name}</span><span className="self-service-table__supporting">{person.phone}</span></td><td>{person.room}</td><td>{person.type}</td><td>{person.arrived}</td><td><Status>{person.status}</Status></td></tr>)}</tbody></DeepModuleTable></Section></div>;
}

const ROOM_NUMBERS = LEARNING_ADMIN_DATA.rooms.map((room) => room.no);

export function RecruitmentModule({ data = RECRUITMENT_DATA }: { data?: typeof RECRUITMENT_DATA }) {
  const [view, setView] = useState<'Timeline' | 'List'>('Timeline');
  return <div className="self-service-module"><DeepModuleSection id="recruitment-candidates" title="Bookings" action={<div className="overview-segmented" role="group" aria-label="Show bookings as">{(['Timeline', 'List'] as const).map((option) => <button key={option} type="button" aria-pressed={view === option} className="overview-segmented__button" onClick={() => setView(option)}>{view === option ? <SignaturePill layoutId="bookings-view-pill" /> : null}<span className="relative z-[1]">{option}</span></button>)}</div>}>{view === 'Timeline' ? <BookingTimeline bookings={data.bookings} rooms={ROOM_NUMBERS} now={HOTEL_NOW} /> : <DeepModuleTable className="self-service-table" emptyColSpan={4}><thead><tr><th>Guest</th><th>Room</th><th>Dates</th><th>Status</th></tr></thead><tbody>{data.bookings.map((booking) => <tr key={booking.id}><td><span className="self-service-table__primary">{booking.name}</span><span className="self-service-table__supporting">{booking.source}</span></td><td>{booking.room}</td><td>{booking.dates}</td><td><Status>{booking.stage}</Status></td></tr>)}</tbody></DeepModuleTable>}</DeepModuleSection><Section id="recruitment-jobs" title="Room types" meta={`${data.roomTypes.length} shown`}><DeepModuleTable className="self-service-table" emptyState={data.roomTypes.length ? undefined : 'No room types yet.'} emptyColSpan={4}><thead><tr><th>Room type</th><th>Rooms</th><th>Free tonight</th><th>Per night</th></tr></thead><tbody>{data.roomTypes.map((type) => <tr key={type.id}><td><span className="self-service-table__primary">{type.name}</span><span className="self-service-table__supporting">{type.rooms}</span></td><td>{type.count}</td><td>{type.freeTonight || 'Full'}</td><td>{type.price}</td></tr>)}</tbody></DeepModuleTable></Section></div>;
}

export function OnboardingAdminModule({ cases = ONBOARDING_CASES }: { cases?: typeof ONBOARDING_CASES }) {
  return <div className="self-service-module"><Section id="onboarding-cases" title="Arrivals today" meta={`${cases.length} shown`}><DeepModuleTable className="self-service-table" emptyState={cases.length ? undefined : 'Nobody is due today.'} emptyColSpan={6}><thead><tr><th>Guest</th><th>Room</th><th>Checks</th><th>Waiting on</th><th>Deposit</th><th>Status</th></tr></thead><tbody>{cases.map((item) => <tr key={item.id}><td className="self-service-table__primary">{item.person}</td><td>{item.room}</td><td><StepMeter done={item.completed} total={item.total} /></td><td>{item.waitingOn}</td><td>{item.deposit}</td><td><Status>{item.state}</Status></td></tr>)}</tbody></DeepModuleTable></Section></div>;
}

export function PerformanceManagementModule({ data = PERFORMANCE_ADMIN_DATA }: { data?: typeof PERFORMANCE_ADMIN_DATA }) {
  return <div className="self-service-module"><DeepModuleSection id="performance-admin-summary" title={`${data.total} owed`}><OwedTreemap stays={data.stays} /></DeepModuleSection><Section id="performance-queue" title="Who still owes" meta={`${data.stays.length} stays`}><DeepModuleTable className="self-service-table" emptyState={data.stays.length ? undefined : 'Nobody owes anything.'} emptyColSpan={3}><thead><tr><th>Guest</th><th>Stay</th><th>Still owes</th></tr></thead><tbody>{data.stays.map((stay) => <tr key={stay.id}><td><span className="self-service-table__primary">{stay.guest}</span><span className="self-service-table__supporting">Room {stay.room}</span></td><td><Status>{stay.stage}</Status></td><td>{stay.owes}</td></tr>)}</tbody></DeepModuleTable></Section></div>;
}

export function LearningDevelopmentModule({ data = LEARNING_ADMIN_DATA }: { data?: typeof LEARNING_ADMIN_DATA }) {
  return <div className="self-service-module"><DeepModuleSection id="learning-admin-summary" title={`${data.rooms.length} rooms now`}><RoomStatusRing rooms={data.rooms} /></DeepModuleSection><Section id="learning-compliance" title="Rooms by type"><DeepModuleTable className="self-service-table" emptyColSpan={4}><thead><tr><th>Room type</th><th>Available</th><th>Occupied</th><th>Not ready</th></tr></thead><tbody>{data.types.map((item) => <tr key={item.id}><td className="self-service-table__primary">{item.name}</td><td>{item.available}</td><td>{item.occupied}</td><td>{item.notReady}</td></tr>)}</tbody></DeepModuleTable></Section><Section id="learning-providers" title="All rooms" meta={`${data.rooms.length} shown`}><DeepModuleTable className="self-service-table" emptyColSpan={4}><thead><tr><th>Room</th><th>Type</th><th>Guest</th><th>Status</th></tr></thead><tbody>{data.rooms.map((room) => <tr key={room.no}><td className="self-service-table__primary">{room.no}</td><td>{room.type}</td><td>{room.guest || 'Nobody'}</td><td><Status>{room.state}</Status></td></tr>)}</tbody></DeepModuleTable></Section></div>;
}
