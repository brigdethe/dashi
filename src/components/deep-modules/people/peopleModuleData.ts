export const PEOPLE_DIRECTORY = [
  { id: 'g-01', name: 'Efua Nyarko', phone: '024 000 0021', room: '301', type: 'Master', arrived: '24 Dec 2026', status: 'In the room' },
  { id: 'g-02', name: 'Akua Agyeman', phone: '024 000 0014', room: '103', type: 'Junior Suite', arrived: '23 Dec 2026', status: 'In the room' },
  { id: 'g-03', name: 'Kwame Boakye', phone: '024 000 0003', room: '102', type: 'Junior Suite', arrived: '24 Dec 2026', status: 'In the room' },
  { id: 'g-04', name: 'Yaw Amponsah', phone: '024 000 0017', room: '202', type: 'Standard', arrived: '25 Dec 2026', status: 'In the room' },
  { id: 'g-05', name: 'Kojo Tetteh', phone: '024 000 0012', room: '302', type: 'Master', arrived: '25 Dec 2026', status: 'In the room' },
  { id: 'g-06', name: 'Adwoa Baidoo', phone: '024 000 0019', room: '201', type: 'Standard', arrived: 'Not yet', status: 'Arriving today' },
  { id: 'g-07', name: 'Abena Owusu', phone: '024 000 0002', room: '101', type: 'Junior Suite', arrived: 'Not yet', status: 'Arriving today' },
  { id: 'g-08', name: 'Kofi Larbi', phone: '024 000 0011', room: '305', type: 'Master', arrived: 'Not yet', status: 'Arriving today' },
];

/** The sample hotel's clock. */
export const HOTEL_NOW = '2026-12-25T19:00';

export const RECRUITMENT_DATA = {
  totalBookings: 14,
  stages: { pending: 7, confirmed: 2, checkedIn: 5 },
  roomTypes: [
    { id: 'junior-suite', name: 'Junior Suite', rooms: '101 to 103', count: 3, freeTonight: 0, price: 'GH₵350.00' },
    { id: 'standard', name: 'Standard', rooms: '201 to 203', count: 3, freeTonight: 1, price: 'GH₵380.00' },
    { id: 'master', name: 'Master', rooms: '301 to 305', count: 5, freeTonight: 1, price: 'GH₵450.00' },
  ],
  bookings: [
    { id: 'b-01', name: 'Akua Agyeman', room: '103', dates: '23 to 25 Dec', start: '2026-12-23', nights: 2, stage: 'Checked in', source: 'Front desk' },
    { id: 'b-02', name: 'Kwame Boakye', room: '102', dates: '24 to 26 Dec', start: '2026-12-24', nights: 2, stage: 'Checked in', source: 'Walk-in' },
    { id: 'b-03', name: 'Efua Nyarko', room: '301', dates: '24 to 27 Dec', start: '2026-12-24', nights: 3, stage: 'Checked in', source: 'Front desk' },
    { id: 'b-04', name: 'Kojo Tetteh', room: '302', dates: '25 to 26 Dec', start: '2026-12-25', nights: 1, stage: 'Checked in', source: 'Walk-in' },
    { id: 'b-05', name: 'Yaw Amponsah', room: '202', dates: '25 to 28 Dec', start: '2026-12-25', nights: 3, stage: 'Checked in', source: 'Front desk' },
    { id: 'b-06', name: 'Abena Owusu', room: '101', dates: '25 to 26 Dec', start: '2026-12-25', nights: 1, stage: 'Confirmed', source: 'Front desk' },
    { id: 'b-07', name: 'Adwoa Baidoo', room: '201', dates: '25 to 27 Dec', start: '2026-12-25', nights: 2, stage: 'Confirmed', source: 'Front desk' },
    { id: 'b-08', name: 'Kofi Larbi', room: '305', dates: '25 to 26 Dec', start: '2026-12-25', nights: 1, stage: 'Pending', source: 'Front desk' },
    { id: 'b-09', name: 'Ama Konadu', room: '203', dates: '26 to 28 Dec', start: '2026-12-26', nights: 2, stage: 'Pending', source: 'Front desk' },
    { id: 'b-10', name: 'Kwabena Darkwa', room: '304', dates: '27 to 29 Dec', start: '2026-12-27', nights: 2, stage: 'Pending', source: 'Front desk' },
    { id: 'b-11', name: 'Esi Mensima', room: '102', dates: '28 to 30 Dec', start: '2026-12-28', nights: 2, stage: 'Pending', source: 'Front desk' },
    { id: 'b-12', name: 'Ama Konadu', room: '201', dates: '29 to 30 Dec', start: '2026-12-29', nights: 1, stage: 'Pending', source: 'Website' },
    { id: 'b-13', name: 'Selorm Agbeko', room: '303', dates: '29 to 31 Dec', start: '2026-12-29', nights: 2, stage: 'Pending', source: 'Front desk' },
    { id: 'b-14', name: 'Maame Serwaa', room: '202', dates: '30 Dec to 1 Jan', start: '2026-12-30', nights: 2, stage: 'Pending', source: 'Front desk' },
  ],
};

/** Four checks before a guest can check in: booking confirmed, one night paid, room clean, room free. */
export const ONBOARDING_CASES = [
  { id: 'a-01', person: 'Adwoa Baidoo', room: '201', state: 'Ready', completed: 4, total: 4, waitingOn: 'Nothing', deposit: 'Paid' },
  { id: 'a-02', person: 'Abena Owusu', room: '101', state: 'Not ready', completed: 3, total: 4, waitingOn: 'Room cleaning', deposit: 'Paid' },
  { id: 'a-03', person: 'Kofi Larbi', room: '305', state: 'Not ready', completed: 2, total: 4, waitingOn: 'One night’s deposit', deposit: 'Not paid' },
  { id: 'a-04', person: 'Yaw Amponsah', room: '202', state: 'Checked in', completed: 4, total: 4, waitingOn: 'Nothing', deposit: 'Paid' },
  { id: 'a-05', person: 'Kojo Tetteh', room: '302', state: 'Checked in', completed: 4, total: 4, waitingOn: 'Nothing', deposit: 'Paid' },
];

export const PERFORMANCE_ADMIN_DATA = {
  total: 'GH₵6,525.00',
  stays: [
    { id: 'o-01', guest: 'Efua Nyarko', room: '301', stage: 'In the room', owes: 'GH₵945.00' },
    { id: 'o-02', guest: 'Selorm Agbeko', room: '303', stage: 'Not arrived', owes: 'GH₵900.00' },
    { id: 'o-03', guest: 'Kwabena Darkwa', room: '304', stage: 'Not arrived', owes: 'GH₵900.00' },
    { id: 'o-04', guest: 'Ama Konadu', room: '203', stage: 'Not arrived', owes: 'GH₵760.00' },
    { id: 'o-05', guest: 'Maame Serwaa', room: '202', stage: 'Not arrived', owes: 'GH₵760.00' },
    { id: 'o-06', guest: 'Esi Mensima', room: '102', stage: 'Not arrived', owes: 'GH₵700.00' },
    { id: 'o-07', guest: 'Kofi Larbi', room: '305', stage: 'Not arrived', owes: 'GH₵450.00' },
    { id: 'o-08', guest: 'Ama Konadu', room: '201', stage: 'Not arrived', owes: 'GH₵380.00' },
    { id: 'o-09', guest: 'Adwoa Baidoo', room: '201', stage: 'Not arrived', owes: 'GH₵380.00' },
    { id: 'o-10', guest: 'Kwame Boakye', room: '102', stage: 'In the room', owes: 'GH₵350.00' },
  ],
};

export const LEARNING_ADMIN_DATA = {
  occupancy: 45,
  types: [
    { id: 'junior-suite', name: 'Junior Suite', available: 0, occupied: 2, notReady: 1 },
    { id: 'standard', name: 'Standard', available: 2, occupied: 1, notReady: 0 },
    { id: 'master', name: 'Master', available: 1, occupied: 2, notReady: 2 },
  ],
  rooms: [
    { no: '101', type: 'Junior Suite', guest: '', state: 'Needs cleaning' },
    { no: '102', type: 'Junior Suite', guest: 'Kwame Boakye, until 26 Dec', state: 'Occupied' },
    { no: '103', type: 'Junior Suite', guest: 'Akua Agyeman, late by 7 hours', state: 'Occupied' },
    { no: '201', type: 'Standard', guest: '', state: 'Available' },
    { no: '202', type: 'Standard', guest: 'Yaw Amponsah, until 28 Dec', state: 'Occupied' },
    { no: '203', type: 'Standard', guest: '', state: 'Available' },
    { no: '301', type: 'Master', guest: 'Efua Nyarko, until 27 Dec', state: 'Occupied' },
    { no: '302', type: 'Master', guest: 'Kojo Tetteh, until 26 Dec', state: 'Occupied' },
    { no: '303', type: 'Master', guest: '', state: 'Being cleaned' },
    { no: '304', type: 'Master', guest: '', state: 'Out of service' },
    { no: '305', type: 'Master', guest: '', state: 'Available' },
  ],
};
