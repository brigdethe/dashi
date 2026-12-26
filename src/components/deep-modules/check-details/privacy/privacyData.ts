import type {
  AccessLogEvent,
  DataPurposeItem,
  IssuedLetter,
  LetterTemplate,
  NotCollectedGroup,
} from './privacyTypes';

export const DATA_PURPOSES: DataPurposeItem[] = [
  { code: 'contact', title: 'Name and contact', fields: ['Name', 'Phone', 'Email', 'Home address'] },
  { code: 'stay', title: 'Stays', fields: ['Room', 'Dates', 'Number of guests', 'Who booked'] },
  { code: 'payments', title: 'Payments', fields: ['Charges', 'Deposits', 'MoMo number'] },
  { code: 'requests', title: 'Requests', fields: ['What was asked for', 'When it was done'] },
];

export const NOT_COLLECTED_GROUPS: NotCollectedGroup[] = [
  {
    group: 'Inside the room',
    items: [
      { name: 'Sound or video', meaning: 'There is nowhere to save recordings from a room.' },
      { name: 'What guests watch or browse', meaning: 'TV and Wi-Fi use is not kept on the record.' },
    ],
  },
  {
    group: 'Outside the hotel',
    items: [
      { name: 'Where guests go', meaning: 'Location is never asked for or saved.' },
      { name: 'Private messages', meaning: 'Only messages the hotel sends are kept.' },
    ],
  },
  {
    group: 'Scores',
    items: [{ name: 'A guest score', meaning: 'Guests are not rated or ranked.' }],
  },
];

export const LETTER_TEMPLATES: LetterTemplate[] = [
  { id: 'msg-booking', code: 'booking_confirmation', displayName: 'Booking confirmation', placeholders: ['Guest name', 'Room', 'Dates', 'Deposit'], selfService: true },
  { id: 'msg-receipt', code: 'payment_receipt', displayName: 'Payment receipt', placeholders: ['Guest name', 'Amount', 'Paid by'], selfService: true },
  { id: 'msg-check-out', code: 'check_out_reminder', displayName: 'Check-out reminder', placeholders: ['Guest name', 'Room', 'Check-out time'], selfService: false },
];

export const INITIAL_ISSUED_LETTERS: IssuedLetter[] = [
  { id: 'sent-02', addressedTo: 'Akua Agyeman', templateCode: 'check_out_reminder', createdAt: '2026-12-25T13:10:00Z', state: 'pending' },
  {
    id: 'sent-01',
    addressedTo: 'Efua Nyarko',
    templateCode: 'booking_confirmation',
    createdAt: '2026-12-20T10:05:00Z',
    state: 'issued',
    body: 'Hello Efua, room 301 at Tisha Hotel is booked for you from 24 to 27 December. Check-in is from 2:00 pm.',
  },
];

export const ACCESS_LOG_EVENTS: AccessLogEvent[] = [
  { actorName: 'Bright Owusu (Receptionist)', actorPersonId: 'staff-01', fieldGroup: 'Guest’s bill', purpose: 'Added minibar items', occurredAt: '2026-12-25T18:05:00Z', outcome: 'viewed' },
  { actorName: 'Bright Owusu (Receptionist)', actorPersonId: 'staff-01', fieldGroup: 'Guest’s ID', purpose: 'Checked it at check-in', occurredAt: '2026-12-24T14:30:00Z', outcome: 'viewed' },
  { actorName: 'Frederick Agyare (Maintenance)', actorPersonId: 'staff-02', fieldGroup: 'Guest’s bill', purpose: 'Not allowed for this job', occurredAt: '2026-12-24T11:05:00Z', outcome: 'denied' },
];
