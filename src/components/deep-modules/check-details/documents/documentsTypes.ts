export type DocumentStatus = 'clean' | 'scanning' | 'pending' | 'infected' | 'rejected';

export interface DocumentItem {
  id: string;
  documentType: string;
  group: string;
  fileName: string;
  contentType: string;
  sizeBytes: number;
  status: DocumentStatus;
  uploadedAt: string;
  readable: boolean;
  summary?: string;
  withheldReason?: string;
}

export interface DocumentPurpose {
  value: string;
  label: string;
}
