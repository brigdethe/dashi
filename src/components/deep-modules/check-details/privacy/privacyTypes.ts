export type PrivacySubView =
  | 'What we hold'
  | 'What we do not collect'
  | 'Messages'
  | 'Who looked'
  | 'Guest rights';

export interface DataPurposeItem {
  code: string;
  title: string;
  fields: string[];
}

export interface NotCollectedGroup {
  group: string;
  items: {
    name: string;
    meaning: string;
  }[];
}

export interface LetterTemplate {
  id: string;
  code: string;
  displayName: string;
  placeholders: string[];
  selfService: boolean;
}

export interface IssuedLetter {
  id: string;
  addressedTo: string;
  templateCode: string;
  createdAt: string;
  state: 'issued' | 'refused' | 'pending';
  body?: string;
  decisionReason?: string;
}

export interface AccessLogEvent {
  actorName: string;
  actorPersonId: string;
  fieldGroup: string;
  purpose: string;
  occurredAt: string;
  outcome: 'viewed' | 'denied';
}
