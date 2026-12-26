export type LetterKind = 'booking_confirmation' | 'payment_receipt' | 'check_out_reminder';
export type LetterState = 'requested' | 'issued' | 'refused';

export interface LetterTemplateRecord {
  id: string;
  code: string;
  kind: LetterKind;
  displayName: string;
  selfService: boolean;
  version: number;
  placeholders: string[];
}

export interface LetterIssueRecord {
  id: string;
  subjectPersonId: string;
  templateCode: string;
  kind: LetterKind;
  state: LetterState;
  addressedTo: string;
  purpose: string;
  mergedFacts: Record<string, string>;
  body: string;
  issuedAt: string | null;
  decisionReason: string;
  createdAt: string;
}

export interface LetterRequestInput {
  templateCode: string;
  addressedTo: string;
  purpose: string;
  idempotencyKey: string;
}

export interface RequestLetterData {
  templates: LetterTemplateRecord[];
  letters: LetterIssueRecord[];
}

export interface RequestLetterModuleProps {
  data?: RequestLetterData;
  onRequest?: (input: LetterRequestInput) => void;
  onOpenLetter?: (letter: LetterIssueRecord) => void;
}
