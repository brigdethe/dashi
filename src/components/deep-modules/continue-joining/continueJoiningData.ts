import type { ContinueJoiningData, JoiningTask } from './continueJoiningTypes';

const TODAY = '25 December 2026';

const deposit: JoiningTask = {
  id: 'task-deposit',
  title: 'Take one night’s deposit, GH₵450.00',
  description: 'At least one night must be paid before the guest can check in.',
  stageName: 'Before check-in',
  state: 'ready',
  dueAt: TODAY,
  blocking: true,
  waived: false,
};

export const CONTINUE_JOINING_DATA: ContinueJoiningData = {
  caseId: 'check-in-kofi-larbi',
  state: 'active',
  startDate: TODAY,
  requiredCompleted: 2,
  requiredTotal: 4,
  nextAction: deposit,
  tasks: [
    { id: 'task-free', title: 'Room 305 is free', description: 'Nobody is in the room.', stageName: 'Before check-in', state: 'completed', dueAt: TODAY, blocking: true, waived: false },
    { id: 'task-clean', title: 'Room 305 is clean', description: 'The room has been cleaned and checked.', stageName: 'Before check-in', state: 'completed', dueAt: TODAY, blocking: true, waived: false },
    deposit,
    { id: 'task-confirm', title: 'Confirm the booking', description: 'The booking can be confirmed once the deposit is paid.', stageName: 'Before check-in', state: 'blocked', dueAt: TODAY, blocking: true, waived: false },
    { id: 'task-key', title: 'Hand over the key', description: 'Give the guest the key to room 305.', stageName: 'At check-in', state: 'blocked', dueAt: TODAY, blocking: false, waived: false },
  ],
  firstDay: {
    startsAt: 'Friday, 25 December 2026. Expected at 14:00, not here yet.',
    location: '305, Master',
    instructions: 'Saturday, 26 December 2026 at 12:00',
    dressCode: 'GH₵450.00 for 1 night',
  },
  contacts: [
    { personId: 'person-reception', personName: 'Bright Owusu', kind: 'future_manager', introduction: 'Payments and keys.' },
    { personId: 'person-maintenance', personName: 'Frederick Agyare', kind: 'buddy', introduction: 'Problems in the room.' },
  ],
};
