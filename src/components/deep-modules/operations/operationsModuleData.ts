import type { SkillAssessment } from '../check-details/overview/types';

export const PAYROLL_RUNS = [
  { id: 'run-2026-12', code: 'December 2026', period: '1 to 31 Dec', type: 'Monthly', people: 6, status: 'Draft', note: 'Not checked yet' },
  { id: 'run-2026-11', code: 'November 2026', period: '1 to 30 Nov', type: 'Monthly', people: 6, status: 'Approved', note: 'Paid 30 Nov' },
  { id: 'run-2026-10', code: 'October 2026', period: '1 to 31 Oct', type: 'Monthly', people: 6, status: 'Approved', note: 'Paid 31 Oct' },
] as const;

export const PAYROLL_DESTINATIONS = [
  { area: 'Staff pay', purpose: 'What each person earns, and any allowance.' },
  { area: 'Extras', purpose: 'Bonuses and overtime waiting for approval.' },
  { area: 'Advances', purpose: 'Money lent to staff, and what has come back.' },
  { area: 'Corrections', purpose: 'Fixing what was already paid.' },
] as const;

export const REPORT_SUBJECTS = [
  { id: 'operations', name: 'Operations', description: 'Arrivals, departures, cleaning, repairs, and tasks.', limitation: 'Shows work, not money.' },
  { id: 'occupancy', name: 'Occupancy', description: 'How many rooms had a guest, by night and by room type.', limitation: 'Counts every room in the hotel, even one that is out of service.' },
  { id: 'finance', name: 'Finance', description: 'Money received, money owed, and how guests paid.', limitation: 'Only the owner can open this.' },
] as const;

export const SAVED_REPORTS = [
  { id: 'report-day', name: 'Today at the hotel', subject: 'Operations', format: 'PDF', freshness: '25 Dec, 19:00', period: 'Today', status: 'Ready' },
  { id: 'report-occupancy', name: 'Rooms filled each night', subject: 'Occupancy', format: 'CSV', freshness: '25 Dec, 19:00', period: 'December', status: 'Ready' },
  { id: 'report-money', name: 'Money received', subject: 'Finance', format: 'PDF', freshness: '25 Dec, 19:00', period: 'December', status: 'Ready' },
  { id: 'report-owed', name: 'Money owed', subject: 'Finance', format: 'CSV', freshness: '25 Dec, 19:00', period: 'Today', status: 'Ready' },
] as const;

export const ANALYTICS_METRICS = [
  { id: 'occupancy', name: 'Occupancy now', value: '45%', definition: '5 of 11 rooms have a guest in them.' },
  { id: 'today', name: 'Received today', value: 'GH₵2,344', definition: 'Cash and MoMo taken on 25 Dec.' },
  { id: 'month', name: 'Received this month', value: 'GH₵10,814', definition: 'Everything taken from 1 to 25 Dec.' },
  { id: 'per-room-sold', name: 'Average per room sold', value: 'GH₵402', definition: 'Room money this month, shared across the nights that were sold.' },
  { id: 'per-room', name: 'Average per room we have', value: 'GH₵39', definition: 'Room money this month, shared across every room and night.' },
] as const;

/** Money received in the last 30 days. */
export const ANALYTICS_VIEWS = [
  { id: 'week-1', name: '26 Nov to 2 Dec', view: 'GH₵1,940', detail: '7 days' },
  { id: 'week-2', name: '3 to 9 Dec', view: 'GH₵2,250', detail: '7 days' },
  { id: 'week-3', name: '10 to 16 Dec', view: 'GH₵2,360', detail: '7 days' },
  { id: 'week-4', name: '17 to 23 Dec', view: 'GH₵2,330', detail: '7 days' },
  { id: 'week-5', name: '24 to 25 Dec', view: 'GH₵3,144', detail: '2 days so far' },
] as const;

export const POLICY_LIFECYCLE = ['Write the rule', 'Check it', 'Get it approved', 'Start using it'] as const;

export const POLICY_OUTCOMES = [
  { id: 'notify', label: 'The front desk gets an alert' },
  { id: 'notify-mgr', label: 'The manager gets an alert' },
  { id: 'review', label: 'The front desk calls the room' },
] as const;

const roomTypes = (juniorSuite: number, standard: number, master: number) => [
  { name: 'Junior Suite', score: juniorSuite },
  { name: 'Standard', score: standard },
  { name: 'Master', score: master },
];

/** Percent of each room type taken, next 7 nights. Room 304 is out of service, so it is left out. */
export const ROOM_TYPE_NIGHTS: SkillAssessment[] = [
  { id: 'fri', controlLabel: 'Fri 25', detail: 'Friday 25 December', skills: roomTypes(100, 67, 75) },
  { id: 'sat', controlLabel: 'Sat 26', detail: 'Saturday 26 December', skills: roomTypes(0, 100, 25) },
  { id: 'sun', controlLabel: 'Sun 27', detail: 'Sunday 27 December', skills: roomTypes(0, 67, 0) },
  { id: 'mon', controlLabel: 'Mon 28', detail: 'Monday 28 December', skills: roomTypes(33, 0, 0) },
  { id: 'tue', controlLabel: 'Tue 29', detail: 'Tuesday 29 December', skills: roomTypes(33, 33, 25) },
  { id: 'wed', controlLabel: 'Wed 30', detail: 'Wednesday 30 December', skills: roomTypes(0, 33, 25) },
  { id: 'thu', controlLabel: 'Thu 31', detail: 'Thursday 31 December', skills: roomTypes(0, 33, 0) },
];
