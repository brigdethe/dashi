import { INITIAL_ISSUED_LETTERS, LETTER_TEMPLATES } from '../check-details/privacy/privacyData';
import type { LetterKind, RequestLetterData } from './requestLetterTypes';

export const REQUEST_LETTER_DATA: RequestLetterData = {
  templates: LETTER_TEMPLATES.map((template, index) => ({
    ...template,
    kind: template.code as LetterKind,
    version: index + 1,
  })),
  letters: INITIAL_ISSUED_LETTERS.map((letter) => ({
    ...letter,
    subjectPersonId: 'guest-efua-nyarko',
    kind: letter.templateCode as LetterKind,
    state: letter.state === 'pending' ? 'requested' : letter.state,
    purpose: '',
    mergedFacts: {},
    body: letter.body ?? '',
    issuedAt: letter.state === 'issued' ? letter.createdAt : null,
    decisionReason: letter.decisionReason ?? '',
  })),
};
