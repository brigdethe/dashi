export const ROOM_CHECKS = [
  { id: 'keys', title: 'Keys returned', detail: 'Both room keys', owner: 'Front desk', status: 'Not checked' },
  { id: 'damage', title: 'Room undamaged', detail: 'Furniture, walls, and bathroom', owner: 'Housekeeping', status: 'Not checked' },
  { id: 'minibar', title: 'Minibar and fridge', detail: 'Add anything used to the bill', owner: 'Housekeeping', status: 'Not checked' },
  { id: 'towels', title: 'Towels and linens', detail: 'Count what is in the room', owner: 'Housekeeping', status: 'Not checked' },
  { id: 'left', title: 'Nothing left behind', detail: 'Log anything found', owner: 'Housekeeping', status: 'Not checked' },
  { id: 'tv', title: 'TV, AC and lights', detail: 'Working and switched off', owner: 'Housekeeping', status: 'Not checked' },
];

export const EXIT_CASES = [
  { id: 'out-103', personName: 'Akua Agyeman', room: 'Room 103, Junior Suite', nights: 2, leaves: '25 Dec, 12:00', isToday: true, owes: 'GH₵0.00', state: '7 hours late', tasks: ROOM_CHECKS },
  { id: 'out-102', personName: 'Kwame Boakye', room: 'Room 102, Junior Suite', nights: 2, leaves: '26 Dec, 12:00', isToday: false, owes: 'GH₵350.00', state: 'Staying', tasks: [] },
  { id: 'out-302', personName: 'Kojo Tetteh', room: 'Room 302, Master', nights: 1, leaves: '26 Dec, 12:00', isToday: false, owes: 'GH₵0.00', state: 'Staying', tasks: [] },
  { id: 'out-301', personName: 'Efua Nyarko', room: 'Room 301, Master', nights: 3, leaves: '27 Dec, 12:00', isToday: false, owes: 'GH₵945.00', state: 'Staying', tasks: [] },
  { id: 'out-202', personName: 'Yaw Amponsah', room: 'Room 202, Standard', nights: 3, leaves: '28 Dec, 12:00', isToday: false, owes: 'GH₵0.00', state: 'Staying', tasks: [] },
];
