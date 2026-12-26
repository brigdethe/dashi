import type { AttendanceDay, AttendanceStatus, CheckDetailsOverviewData } from './types';

/** Room 301 in December: nights with a guest, and nights that are booked. */
const NIGHTS: Record<number, AttendanceStatus> = {
  14: 'present',
  15: 'present',
  16: 'present',
  24: 'present',
  25: 'present',
  26: 'remote',
};

const decemberDays: AttendanceDay[] = Array.from({ length: 31 }, (_, index) => ({
  day: index + 1,
  status: NIGHTS[index + 1] ?? 'none',
}));

const nightsWith = (status: AttendanceStatus) =>
  decemberDays.filter((day) => day.status === status).length;

/** The guest's initials, drawn in the app's own colours. */
const initialsPicture = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 88 88"><rect width="88" height="88" fill="#d9ebe5"/><text x="44" y="55" text-anchor="middle" font-family="Arial, sans-serif" font-size="32" font-weight="600" fill="#0e7c5a">EN</text></svg>',
)}`;

export const checkDetailsOverviewData: CheckDetailsOverviewData = {
  employee: {
    name: 'Efua Nyarko',
    initials: 'EN',
    avatarUrl: initialsPicture,
    role: 'Room 301',
    department: 'Master',
    employeeNumber: '024 000 0021',
    status: 'In the room',
    arrives: '24 December 2026',
    leaves: '27 December 2026, 12:00',
    nights: '3',
    adults: '1',
    bookedThrough: 'Front desk',
  },
  pastStays: [
    { id: 'stay-june', room: 'Room 302, Master', nights: '2 nights in June', paid: 'GH₵936.00 paid', year: 2026 },
    { id: 'stay-march', room: 'Room 202, Standard', nights: '1 night in March', paid: 'GH₵380.00 paid', year: 2026 },
  ],
  personalDetails: [
    { id: 'email', label: 'Email', value: 'Not recorded', isMissing: true },
    { id: 'phone', label: 'Phone', value: '024 000 0021' },
    { id: 'address', label: 'Home city', value: 'Kumasi' },
    { id: 'date-of-birth', label: 'Date of birth', value: '14 May 1990' },
  ],
  performanceEmptyState: 'No requests from this guest yet.',
  hoursPeriods: [
    { id: 'this-stay', label: 'This stay', total: 1395, note: 'Room, plus GH₵45.00 from the minibar on Friday.', days: [{ label: 'Thu 24', amount: 450 }, { label: 'Fri 25', amount: 495 }, { label: 'Sat 26', amount: 450 }] },
    { id: 'june', label: 'June', total: 936, note: 'Room, plus GH₵36.00 from the minibar.', days: [{ label: 'Night 1', amount: 486 }, { label: 'Night 2', amount: 450 }] },
    { id: 'march', label: 'March', total: 380, note: 'Room only.', days: [{ label: 'Night 1', amount: 380 }] },
  ],
  documents: [
    { id: 'booking-confirmation', name: 'Booking confirmation', extension: 'pdf', summary: 'Room, dates, and price agreed.' },
    { id: 'deposit-receipt', name: 'Deposit receipt', extension: 'pdf', summary: 'GH₵450.00 by MoMo, 24 Dec.' },
    { id: 'registration-form', name: 'Registration form', extension: 'pdf', summary: 'Signed by the guest at check-in.' },
  ],
  documentOverflowCount: 0,
  completion: {
    completed: 7,
    total: 13,
    explanation: 'Ask the guest for these when you can.',
    missingItems: ['Email', 'Address', 'Region', 'Emergency contact', 'Relationship', 'Emergency phone'],
  },
  attendance: {
    label: 'December 2026',
    isoMonth: '2026-12',
    startsOn: 2,
    days: decemberDays,
    summaries: [
      { status: 'present', label: 'Guest stayed', count: nightsWith('present') },
      { status: 'remote', label: 'Booked', count: nightsWith('remote') },
      { status: 'late', label: 'Late out', count: nightsWith('late') },
      { status: 'leave', label: 'Not for sale', count: nightsWith('leave') },
    ],
  },
  payroll: {
    currencyLabel: 'GH₵',
    lines: [
      { id: 'room', label: 'Room, 3 nights', value: '1,350.00' },
      { id: 'malt', label: '2 Malt', value: '30.00' },
      { id: 'water', label: '3 Water 500ml', value: '15.00' },
      { id: 'deposit', label: 'Deposit paid by MoMo', value: '-450.00' },
    ],
    paid: 450,
    owes: 945,
  },
  myDetails: {
    intro: 'Check changes against the guest’s ID before saving them.',
    sections: [
      {
        id: 'personal',
        title: 'Guest',
        description: 'Who is staying.',
        fields: [
          { id: 'first_name', label: 'First name', value: 'Efua', verificationLevel: 'staff_verified', verificationLabel: 'Checked at the front desk', selfAssertable: true },
          { id: 'last_name', label: 'Last name', value: 'Nyarko', verificationLevel: 'staff_verified', verificationLabel: 'Checked at the front desk', selfAssertable: true },
          { id: 'date_of_birth', label: 'Date of birth', value: '14 May 1990', verificationLevel: 'staff_verified', verificationLabel: 'Checked at the front desk', selfAssertable: true },
          { id: 'nationality', label: 'Nationality', value: 'Ghanaian', verificationLevel: 'staff_verified', verificationLabel: 'Checked at the front desk', selfAssertable: true },
        ],
      },
      {
        id: 'contact',
        title: 'Contact',
        description: 'How to reach the guest.',
        fields: [
          { id: 'phone', label: 'Phone', value: '024 000 0021', verificationLevel: 'staff_verified', verificationLabel: 'Checked at the front desk', selfAssertable: true },
          { id: 'personal_email', label: 'Email', value: '', verificationLevel: 'self_declared', verificationLabel: 'Guest told us', selfAssertable: true, isMissing: true },
        ],
      },
      {
        id: 'address',
        title: 'Home address',
        description: 'Where the guest lives.',
        fields: [
          { id: 'address_line_1', label: 'Address', value: '', verificationLevel: 'self_declared', verificationLabel: 'Guest told us', selfAssertable: true, isMissing: true },
          { id: 'city', label: 'City', value: 'Kumasi', verificationLevel: 'self_declared', verificationLabel: 'Guest told us', selfAssertable: true },
          { id: 'region', label: 'Region', value: '', verificationLevel: 'self_declared', verificationLabel: 'Guest told us', selfAssertable: true, isMissing: true },
        ],
      },
      {
        id: 'emergency',
        title: 'Emergency contact',
        description: 'Who to call if something happens.',
        fields: [
          { id: 'emergency_contact_name', label: 'Name', value: '', verificationLevel: 'self_declared', verificationLabel: 'Guest told us', selfAssertable: true, isMissing: true },
          { id: 'emergency_contact_relationship', label: 'Relationship', value: '', verificationLevel: 'self_declared', verificationLabel: 'Guest told us', selfAssertable: true, isMissing: true },
          { id: 'emergency_contact_phone', label: 'Phone', value: '', verificationLevel: 'self_declared', verificationLabel: 'Guest told us', selfAssertable: true, isMissing: true },
        ],
      },
      {
        id: 'statutory',
        title: 'ID',
        description: 'What was shown at check-in.',
        fields: [
          { id: 'ghana_card_pin', label: 'Ghana Card', value: 'Seen on 24 Dec 2026', verificationLevel: 'staff_verified', verificationLabel: 'Checked at the front desk', selfAssertable: true },
        ],
      },
    ],
    bankAccounts: [
      { id: 'momo', bankName: 'MTN MoMo', maskedAccountNumber: '024 *** 0021', accountName: 'Efua Nyarko', accountType: 'Mobile money', currency: 'GHS', verificationLevel: 'staff_verified', verificationLabel: 'Checked at the front desk' },
    ],
    nextOfKin: [],
    dependants: [],
  },
};
