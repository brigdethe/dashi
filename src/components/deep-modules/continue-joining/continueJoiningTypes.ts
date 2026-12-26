export type JoiningTaskState = 'blocked' | 'ready' | 'in_progress' | 'awaiting_evidence' | 'completed' | 'cancelled';

export interface JoiningTask {
  id: string;
  title: string;
  description: string;
  stageName: string;
  state: JoiningTaskState;
  dueAt: string | null;
  blocking: boolean;
  waived: boolean;
}

export interface ContinueJoiningData {
  caseId: string;
  state: 'planned' | 'active' | 'on_hold' | 'completed' | 'cancelled';
  startDate: string | null;
  requiredCompleted: number;
  requiredTotal: number;
  nextAction: JoiningTask | null;
  tasks: JoiningTask[];
  firstDay: { startsAt: string; location: string | null; instructions: string; dressCode: string | null } | null;
  contacts: Array<{ personId: string; personName: string; kind: 'buddy' | 'future_manager' | 'report_to' | 'sponsor' | 'team_contact'; introduction: string }>;
}

export interface ContinueJoiningModuleProps {
  data?: ContinueJoiningData;
  onOpenTask?: (task: JoiningTask) => void;
  onAddCalendar?: (firstDay: NonNullable<ContinueJoiningData['firstDay']>) => void;
  onAskForHelp?: () => void;
}
