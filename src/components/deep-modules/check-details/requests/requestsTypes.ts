export type RequestChangeState =
  | 'waiting'
  | 'submitted'
  | 'needs_information'
  | 'accepted'
  | 'approved'
  | 'refused'
  | 'rejected'
  | 'withdrawn'
  | 'draft'
  | 'superseded';

export type RequestChangeKind = 'assertion' | 'request';

export interface RequestChangeEntry {
  id: string;
  kind: RequestChangeKind;
  title: string;
  value: string;
  reason?: string;
  state: RequestChangeState;
  outcomeDetail: string;
  withdrawable: boolean;
  createdAt: string;
  decidedAt?: string | null;
}

export type RequestSeverity = 'warning' | 'success' | 'danger' | 'neutral';
