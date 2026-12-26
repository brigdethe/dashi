import { Clock3 } from 'lucide-react';
import type { MyDetailsField, MyDetailsSection } from '../overview/types';
import { PLACEHOLDER_NOTE_ID } from '../overview/OverviewPrimitives';
import {
  DeepModuleButton,
  DeepModuleSection,
  DeepModuleRecordRow,
} from '../../DeepModulePrimitives';

function hasEditableFields(section: MyDetailsSection) {
  return section.fields.some((field) => field.selfAssertable);
}

function getFieldValue(field: MyDetailsField) {
  const value = field.value.trim();

  return field.isMissing || value.length === 0 ? 'Not recorded yet' : field.value;
}

function isFieldMissing(field: MyDetailsField) {
  return field.isMissing || field.value.trim().length === 0;
}

function renderMyDetailsRecordField(field: MyDetailsField) {
  const missing = isFieldMissing(field);

  return (
    <DeepModuleRecordRow as="div" key={field.id} className="my-details-field my-details-section__field">
      <dt className="my-details-field__main my-details-section__main">
        <span className="my-details-field__label my-details-section__label">
          {field.label}
        </span>
      </dt>
      <dd className="my-details-field__meta my-details-section__meta">
        <span
          className={`my-details-field__value my-details-section__value ${
            missing
              ? 'my-details-field__value--missing my-details-section__value--missing'
              : ''
          }`}
        >
          {getFieldValue(field)}
        </span>
        {field.hasHistory ? (
          <DeepModuleButton
            variant="text"
            aria-label={`View history for ${field.label}`}
            aria-describedby={PLACEHOLDER_NOTE_ID}
            className="my-details-field__history"
          >
            <span>
              History
            </span>
            <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
          </DeepModuleButton>
        ) : null}
      </dd>
    </DeepModuleRecordRow>
  );
}

export function MyDetailsRecordSections({ sections }: { sections: MyDetailsSection[] }) {
  return (
    <div className="my-details-record my-details-section-stack">
      {sections.map((section) => (
        <div key={section.id} className="my-details-record__section">
          <DeepModuleSection
            id={`my-details-${section.id}`}
            title={section.title}
            className="my-details-section"
            action={hasEditableFields(section) ? (
              <DeepModuleButton
                variant="text"
                aria-label={`Edit ${section.title}`}
                aria-describedby={PLACEHOLDER_NOTE_ID}
                className="my-details-section__edit"
              >
                <span>
                  Edit
                </span>
              </DeepModuleButton>
            ) : null}
          >
            <dl className="my-details-record__fields my-details-section__fields">
              {section.fields.map(renderMyDetailsRecordField)}
            </dl>
          </DeepModuleSection>
        </div>
      ))}
    </div>
  );
}
