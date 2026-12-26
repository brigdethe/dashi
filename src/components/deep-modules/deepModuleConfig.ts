import type { SidePanelItem } from '../../data/sidePanelCatalog';

export const RECORD_SECTION_TABS = [
  'Overview',
  'Details',
  'Documents',
] as const;

export type RecordSection = (typeof RECORD_SECTION_TABS)[number];

export const DEFAULT_RECORD_SECTION: RecordSection = 'Overview';

type DeepModuleItem = Pick<SidePanelItem, 'id' | 'label' | 'note'>;

export function getDeepModuleDescription(item: DeepModuleItem): string {
  return item.note ?? `${item.label} frontend preview.`;
}

export function getDeepModuleEmptyMessage(
  item: DeepModuleItem,
  recordSection?: string,
): string | null {
  if (item.id === 'check-details' && recordSection === DEFAULT_RECORD_SECTION) {
    return null;
  }

  const subject = item.id === 'check-details' && recordSection
    ? recordSection
    : item.label;

  return `${subject} has not been designed for this frontend preview yet.`;
}
