export interface CareerRole { id: string; room: string; type: string; price: string; freeUntil: string; ready: string; }
export interface LearningRecord { id: string; room: string; type: string; cleaner: string; neededFor: string; progress: number; status: string; waitingForCheck: number; steps: Array<{ id: string; title: string; durationMinutes: number; status: string }>; }
export interface CleaningJob { id: string; room: string; type: string; neededFor: string; status: string; }
export interface CriticalPosition { id: string; item: string; foundIn: string; foundBy: string; foundOn: string; kept: string; status: string; }
export interface AssetAssignment { id: string; problem: string; room: string; priority: string; assignedTo: string; status: string; }
export interface AccessAssignment { id: string; name: string; work: string; phone: string; status: string; }
export interface ServiceRequest { id: string; room: string; subject: string; category: string; createdAt: string; status: string; }
export interface PerformanceObjective { id: string; task: string; priority: string; assignedTo: string; due: string; }
export interface OrganisationUnit { id: string; name: string; value: string; }

export const CAREER_ROLES: CareerRole[] = [
  { id: 'free-203', room: '203', type: 'Standard', price: 'GH₵380.00', freeUntil: '26 Dec', ready: 'Ready' },
  { id: 'free-303', room: '303', type: 'Master', price: 'GH₵450.00', freeUntil: '29 Dec', ready: 'Being cleaned' },
];

export const LEARNING_DATA: LearningRecord = {
  id: 'clean-303', room: '303', type: 'Master', cleaner: 'Housekeeping', neededFor: 'Selorm Agbeko, 29 Dec', progress: 60, status: 'In progress', waitingForCheck: 20,
  steps: [
    { id: 'linen', title: 'Change bed linen', durationMinutes: 10, status: 'Completed' },
    { id: 'bathroom', title: 'Clean the bathroom', durationMinutes: 15, status: 'Completed' },
    { id: 'floor', title: 'Sweep and mop', durationMinutes: 10, status: 'Completed' },
    { id: 'towels', title: 'Put out towels and soap', durationMinutes: 5, status: 'Ready' },
    { id: 'minibar', title: 'Check the minibar', durationMinutes: 5, status: 'Ready' },
  ],
};

export const CLEANING_QUEUE: CleaningJob[] = [
  { id: 'clean-101', room: '101', type: 'Junior Suite', neededFor: 'Abena Owusu, today', status: 'Waiting' },
];

export const CRITICAL_POSITIONS: CriticalPosition[] = [
  { id: 'lost-1', item: 'Phone charger, black', foundIn: 'Room 101', foundBy: 'Housekeeping', foundOn: '25 Dec 2026', kept: 'Front desk', status: 'Waiting for owner' },
];

export const PERFORMANCE_DATA = {
  task: 'Call guest about tomorrow’s arrival', priority: 'High', assignedTo: 'Nobody yet', status: 'Waiting',
  tasks: [
    { id: 'task-1', task: 'Call guest about tomorrow’s arrival', priority: 'High', assignedTo: 'Nobody yet', due: '25 Dec 2026' },
    { id: 'task-2', task: 'Check minibar stock for the weekend', priority: 'Normal', assignedTo: 'Nobody yet', due: '26 Dec 2026' },
    { id: 'task-3', task: 'Replace bulb in corridor, floor 2', priority: 'Low', assignedTo: 'Nobody yet', due: '28 Dec 2026' },
  ] satisfies PerformanceObjective[],
};

export const COMPANY_DATA = {
  hotel: 'Tisha Hotel',
  country: 'Ghana',
  currency: 'GHS',
  timeZone: 'Africa/Accra',
  rules: [
    { id: 'check-in', name: 'Check-in time', value: '2:00 pm' },
    { id: 'check-out', name: 'Check-out time', value: '12:00 noon' },
    { id: 'online-deposit', name: 'Online booking deposit', value: '50%' },
    { id: 'walk-in-payment', name: 'Walk-in payment before check-in', value: '0%' },
  ] satisfies OrganisationUnit[],
  roomTypes: [
    { id: 'junior-suite', name: 'Junior Suite', value: 'GH₵350.00' },
    { id: 'standard', name: 'Standard', value: 'GH₵380.00' },
    { id: 'master', name: 'Master', value: 'GH₵450.00' },
  ] satisfies OrganisationUnit[],
};

export const ASSET_DATA: { assets: AssetAssignment[]; access: AccessAssignment[] } = {
  assets: [
    { id: 'job-1', problem: 'Air conditioner not cooling', room: '304', priority: 'High', assignedTo: 'Nobody yet', status: 'Open' },
    { id: 'job-2', problem: 'Bathroom tap dripping', room: '102', priority: 'Normal', assignedTo: 'Nobody yet', status: 'Open' },
  ],
  access: [],
};

export const REQUEST_DATA: ServiceRequest[] = [
  { id: 'rr-1', room: 'Room 202', subject: 'Two extra towels', category: 'Housekeeping', createdAt: '25 Dec, 18:20', status: 'Open' },
  { id: 'rr-2', room: 'Room 302', subject: 'Wake-up call at 05:30', category: 'Front desk', createdAt: '25 Dec, 17:45', status: 'Open' },
  { id: 'rr-3', room: 'Room 102', subject: 'Extra pillow', category: 'Housekeeping', createdAt: '25 Dec, 15:10', status: 'Completed' },
];
