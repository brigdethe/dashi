import type { DocumentItem, DocumentPurpose } from './documentsTypes';

export const DOCUMENT_PURPOSES: readonly DocumentPurpose[] = [
  { value: 'registration', label: 'Registration form' },
  { value: 'identity_document', label: 'ID (Ghana Card or passport)' },
  { value: 'payment_proof', label: 'Proof of payment' },
  { value: 'company_letter', label: 'Letter from a company that is paying' },
  { value: 'other', label: 'Something else' },
] as const;

/** Newest first. */
export const INITIAL_DOCUMENTS: DocumentItem[] = [
  {
    id: 'registration-form',
    documentType: 'registration',
    group: 'Check-in',
    fileName: 'Registration form.pdf',
    contentType: 'application/pdf',
    sizeBytes: 212992,
    status: 'clean',
    uploadedAt: '2026-12-24T14:30:00Z',
    readable: true,
    summary: 'Signed by the guest at check-in.',
  },
  {
    id: 'deposit-receipt',
    documentType: 'receipt',
    group: 'Payments',
    fileName: 'Deposit receipt.pdf',
    contentType: 'application/pdf',
    sizeBytes: 61440,
    status: 'clean',
    uploadedAt: '2026-12-24T14:20:00Z',
    readable: true,
    summary: 'GH₵450.00 by MoMo, 24 Dec.',
  },
  {
    id: 'booking-confirmation',
    documentType: 'booking',
    group: 'Booking',
    fileName: 'Booking confirmation.pdf',
    contentType: 'application/pdf',
    sizeBytes: 96256,
    status: 'clean',
    uploadedAt: '2026-12-20T10:00:00Z',
    readable: true,
    summary: 'Room, dates, and price agreed.',
  },
];
