import { useState, useRef, type ReactNode } from 'react';
import {
  FileText,
  Lock,
  ShieldAlert,
  UploadCloud,
  CheckCircle2,
  AlertCircle,
  Eye,
  Download,
  ChevronDown,
} from 'lucide-react';
import { IconPlaceholderAction } from '../overview/OverviewPrimitives';
import { DOCUMENT_PURPOSES, INITIAL_DOCUMENTS } from './documentsData';
import type { DocumentItem } from './documentsTypes';
import {
  DeepModuleField,
  DeepModuleCard,
  DeepModuleLayout,
  DeepModulePane,
  DeepModuleRecordRow,
  DeepModuleSelect,
} from '../../DeepModulePrimitives';

interface DocumentsTabProps {
  recordTabs?: ReactNode;
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function DocumentRow({ item }: { item: DocumentItem; key?: string }) {
  const isClean = item.status === 'clean';

  return (
    <DeepModuleRecordRow className="overview-document-row group">
      <span className="overview-document-file-icon" aria-hidden="true">
        {!item.readable ? (
          <Lock className="h-[17px] w-[17px]" strokeWidth={2} />
        ) : (
          <FileText className="h-[17px] w-[17px]" strokeWidth={2} />
        )}
      </span>

      <span className="overview-document-row__details">
        <span className="overview-document-row__name">{item.fileName}</span>
        <span className="overview-document-row__summary">
          {item.summary || `${formatDate(item.uploadedAt)} · ${formatSize(item.sizeBytes)}`}
        </span>
        {!item.readable && item.withheldReason ? (
          <p className="mt-1 text-[10.5px] text-[#888888]">{item.withheldReason}</p>
        ) : null}
      </span>

      <span className="overview-document-row__actions opacity-0 transition-opacity focus-within:opacity-100 group-hover:opacity-100 sm:opacity-100">
        {item.readable && isClean ? (
          <>
            <IconPlaceholderAction label={`View ${item.fileName}`} icon={Eye} />
            <IconPlaceholderAction label={`Download ${item.fileName}`} icon={Download} />
          </>
        ) : item.readable ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#EFF6FF] px-2.5 py-1 text-[11px] font-medium text-[#2563EB] dark:bg-[#1E3A8A]/30 dark:text-[#93C5FD]">
            <ShieldAlert className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
            Safety check
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF2F2] px-2.5 py-1 text-[11px] font-medium text-[#DC2626] dark:bg-[#991B1B]/30 dark:text-[#FCA5A5]">
            <Lock className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
            Withheld
          </span>
        )}
      </span>
    </DeepModuleRecordRow>
  );
}

export function DocumentsTab({ recordTabs }: DocumentsTabProps) {
  const [documents, setDocuments] = useState<DocumentItem[]>(INITIAL_DOCUMENTS);
  const [selectedPurpose, setSelectedPurpose] = useState<string>(
    DOCUMENT_PURPOSES[0].value,
  );
  const [uploadSuccess, setUploadSuccess] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const withheldCount = documents.filter((d) => !d.readable).length;
  const cleanCount = documents.filter((d) => d.status === 'clean' && d.readable).length;

  const handleFileSelected = (file: File) => {
    setIsUploading(true);
    setUploadSuccess(null);

    // Simulate safe upload & scan queuing
    setTimeout(() => {
      const newDoc: DocumentItem = {
        id: `doc-uploaded-${Date.now()}`,
        documentType: selectedPurpose,
        group: 'Recently uploaded',
        fileName: file.name,
        contentType: file.type || 'application/pdf',
        sizeBytes: file.size,
        status: 'clean',
        uploadedAt: new Date().toISOString(),
        readable: true,
      };

      setDocuments((prev) => [newDoc, ...prev]);
      setIsUploading(false);
      setUploadSuccess(`"${file.name}" added.`);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }, 600);
  };

  return (
    <DeepModuleLayout className="documents-tab" aria-labelledby="documents-records-title">
      {/* Left Column: Top tabs + cards (11 share) */}
      <DeepModulePane
        as="aside"
        variant="primary"
        className="documents-tab__aside"
        aria-label="Guest papers and uploads"
      >
        {recordTabs ? (
          <div className="documents-tab__tabs">{recordTabs}</div>
        ) : null}

        <div className="deep-module-scroll-content thin-scrollbar documents-tab__aside-content">
          {/* Attach Evidence Card */}
          <DeepModuleCard id="attach-document-evidence" title="Add a paper">
          <div className="space-y-3">
            <p className="text-[12.5px] leading-relaxed text-[#555555] dark:text-[#9CA3AF]">
              Add a photo or scan to this guest’s record.
            </p>

            <DeepModuleField id="document-purpose" label="What is it?">
              <div className="document-purpose-select-wrapper">
                <DeepModuleSelect
                  id="document-purpose"
                  value={selectedPurpose}
                  onChange={(e) => setSelectedPurpose(e.target.value)}
                  className="document-purpose-select"
                  disabled={isUploading}
                >
                  {DOCUMENT_PURPOSES.map((p) => (
                    <option key={p.value} value={p.value}>
                      {p.label}
                    </option>
                  ))}
                </DeepModuleSelect>
                <ChevronDown
                  className="document-purpose-select__chevron"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </div>
            </DeepModuleField>

            <label
              htmlFor="document-file-input"
              className="document-upload-dropzone"
            >
              <input
                id="document-file-input"
                ref={fileInputRef}
                type="file"
                className="hidden"
                accept=".pdf,.docx,.jpg,.jpeg,.png"
                disabled={isUploading}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleFileSelected(file);
                }}
              />
              <UploadCloud
                className="mb-1.5 h-[20px] w-[20px] text-[#111111] dark:text-[#F3F4F6]"
                strokeWidth={2}
                aria-hidden="true"
              />
              <span className="text-[13px] font-medium text-[#111111] dark:text-[#F3F4F6]">
                {isUploading ? 'Adding file...' : 'Choose a file'}
              </span>
              <span className="mt-0.5 text-[11px] text-[#737373] dark:text-[#9CA3AF]">
                PDF, Word, JPG or PNG (max 10MB)
              </span>
            </label>

            {uploadSuccess ? (
              <div className="flex items-center gap-2 rounded-xl bg-[#EBF8EE] p-2.5 text-[12px] font-medium text-[#14B83C] dark:bg-[#064E3B]/30 dark:text-[#34D399]">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{uploadSuccess}</span>
              </div>
            ) : null}
          </div>
        </DeepModuleCard>

        {/* Legal Rights Notice Card (Act 843 compliance) */}
        {withheldCount > 0 ? (
          <DeepModuleCard id="withheld-legal-notice" title="Private files">
            <div className="flex items-start gap-2.5">
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0 text-[#DC2626]"
                aria-hidden="true"
              />
              <p className="text-[12px] leading-relaxed text-[#555555] dark:text-[#9CA3AF]">
                {withheldCount === 1
                  ? 'One file is private, so you cannot open it.'
                  : `${withheldCount} files are private, so you cannot open them.`}{' '}
                Ask the manager if you need to see them.
              </p>
            </div>
          </DeepModuleCard>
        ) : null}

        {/* Document Stats & Verification Status */}
        <DeepModuleCard id="document-verification-status" title="On file">
          <div className="space-y-2.5 text-[12.5px]">
            <div className="flex items-center justify-between border-b border-[#2563EB]/10 pb-2 dark:border-white/10">
              <span className="text-[#555555] dark:text-[#9CA3AF]">Papers</span>
              <span className="font-[550] text-[#111111] dark:text-[#F3F4F6]">
                {documents.length}
              </span>
            </div>
            <div className="flex items-center justify-between border-b border-[#2563EB]/10 pb-2 dark:border-white/10">
              <span className="text-[#555555] dark:text-[#9CA3AF]">Ready to open</span>
              <span className="font-[550] text-[#14B83C] dark:text-[#34D399]">
                {cleanCount}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#555555] dark:text-[#9CA3AF]">Last added</span>
              <span className="font-normal text-[#737373] dark:text-[#9CA3AF]">
                {documents[0] ? formatDate(documents[0].uploadedAt) : 'Never'}
              </span>
            </div>
          </div>
        </DeepModuleCard>
        </div>
      </DeepModulePane>

      {/* Right Column: Documents Header & Flat List (9 share) */}
      <DeepModulePane variant="secondary" className="documents-tab__main">
        {/* Right Column Signature Header */}
        <div className="documents-records__header">
          <h2 id="documents-records-title" className="documents-records__title">
            Guest papers
          </h2>
          <p className="documents-records__subtitle">
            Forms, receipts, and ID for this stay.
          </p>
        </div>

        <div
          className="thin-scrollbar documents-tab__content overview-documents-section"
          aria-label="Guest papers"
        >
          {documents.length > 0 ? (
            <ul className="overview-documents__list">
              {documents.map((item) => (
                <DocumentRow key={item.id} item={item} />
              ))}
            </ul>
          ) : (
            <div className="documents-empty-state">
              <FileText
                className="mb-3 h-6 w-6 text-[#111111] dark:text-[#F3F4F6]"
                strokeWidth={2}
                aria-hidden="true"
              />
              <p className="documents-empty-state__title">No papers yet</p>
              <p className="documents-empty-state__description">
                Add one from the left and it will show here.
              </p>
            </div>
          )}
        </div>
      </DeepModulePane>
    </DeepModuleLayout>
  );
}
