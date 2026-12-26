import { useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import type {
  MyDetailsData,
  MyDetailsField,
  OverviewEmployee,
} from '../overview/types';
import { PLACEHOLDER_NOTE_ID } from '../overview/OverviewPrimitives';

const NOT_RECORDED = 'Not recorded';

type EditableField = MyDetailsField & {
  sectionId: string;
  sectionTitle: string;
};

function getEditableFields(data: MyDetailsData): EditableField[] {
  return data.sections.flatMap((section) =>
    section.fields
      .filter((field) => field.selfAssertable)
      .map((field) => ({
        ...field,
        sectionId: section.id,
        sectionTitle: section.title,
      })),
  );
}

function getAttentionFields(data: MyDetailsData) {
  const fields = getEditableFields(data);
  const missing = fields.filter((field) => field.isMissing);

  return missing.length > 0 ? missing : fields.slice(0, 8);
}

function getOnFileFields(data: MyDetailsData): EditableField[] {
  return getEditableFields(data).filter((field) => !field.isMissing && field.value.trim().length > 0);
}

function getDisplayValue(field: MyDetailsField) {
  const value = field.value.trim();

  return field.isMissing || value.length === 0 ? NOT_RECORDED : value;
}

function getPersonalValue(data: MyDetailsData, fieldId: string) {
  const field = data.sections
    .find((section) => section.id === 'personal')
    ?.fields.find((candidate) => candidate.id === fieldId);

  return field ? getDisplayValue(field) : NOT_RECORDED;
}

function QuickLookDisclosure({
  id,
  title,
  isOpen,
  onToggle,
  children,
}: {
  id: string;
  title: string;
  isOpen: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <section
      className="my-details-quick-look__disclosure"
      aria-labelledby={`${id}-title`}
    >
      <h3 className="my-details-quick-look__section-title">
        <button
          type="button"
          id={`${id}-title`}
          aria-expanded={isOpen}
          aria-controls={`${id}-content`}
          className="my-details-quick-look__section-toggle"
          onClick={onToggle}
        >
          <span>{title}</span>
          <ChevronDown
            className="my-details-quick-look__section-icon"
            aria-hidden="true"
            data-open={isOpen}
          />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {isOpen ? (
          <motion.div
            key={`${id}-panel`}
            id={`${id}-content`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            {children}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}

const ON_FILE_ID = 'my-details-quick-look-on-file';
const MISSING_ID = 'my-details-quick-look-missing';

export function MyDetailsQuickLook({
  employee,
  data,
}: {
  employee: OverviewEmployee;
  data: MyDetailsData;
}) {
  const editableFields = getAttentionFields(data);
  const onFileFields = getOnFileFields(data);
  const dateOfBirth = getPersonalValue(data, 'date_of_birth');
  const nationality = getPersonalValue(data, 'nationality');

  const [activeSection, setActiveSection] = useState<string | null>(MISSING_ID);

  function toggleDisclosure(id: string) {
    setActiveSection((current) => (current === id ? null : id));
  }

  return (
    <section
      className="my-details-quick-look"
      aria-labelledby="my-details-quick-look-title"
    >
      <div className="my-details-quick-look__header">
        <h2
          id="my-details-quick-look-title"
          className="my-details-quick-look__title"
        >
          Guest details
        </h2>
        <p className="my-details-quick-look__subtitle">
          What is on file for this guest, and what is still missing.
        </p>
        <span className="sr-only">{data.intro}</span>
      </div>

      <div className="my-details-quick-look__profile">
        <img
          src={employee.avatarUrl}
          alt=""
          className="my-details-quick-look__avatar"
        />
        <dl className="my-details-quick-look__identity" aria-label="Profile summary">
          <div className="my-details-quick-look__fact">
            <dt className="sr-only">Full name</dt>
            <dd>{employee.name}</dd>
          </div>
          <div className="my-details-quick-look__fact">
            <dt className="sr-only">Date of birth</dt>
            <dd>{dateOfBirth}</dd>
          </div>
          <div className="my-details-quick-look__fact">
            <dt className="sr-only">Nationality</dt>
            <dd>{nationality}</dd>
          </div>
        </dl>
      </div>

      {onFileFields.length > 0 ? (
        <QuickLookDisclosure
          id={ON_FILE_ID}
          title="On file"
          isOpen={activeSection === ON_FILE_ID}
          onToggle={() => toggleDisclosure(ON_FILE_ID)}
        >
          <dl className="my-details-quick-look__fields">
            {onFileFields.map((field) => (
              <div
                key={`${field.sectionId}-${field.id}`}
                className="my-details-field"
              >
                <dt className="my-details-field__main">
                  <span className="my-details-field__label">{field.label}</span>
                  <span className="my-details-field__section">
                    {field.sectionTitle}
                  </span>
                </dt>
                <dd className="my-details-field__value">
                  {getDisplayValue(field)}
                </dd>
              </div>
            ))}
          </dl>
        </QuickLookDisclosure>
      ) : null}

      {editableFields.length > 0 ? (
        <QuickLookDisclosure
          id={MISSING_ID}
          title="Missing"
          isOpen={activeSection === MISSING_ID}
          onToggle={() => toggleDisclosure(MISSING_ID)}
        >
          <dl className="my-details-quick-look__fields">
            {editableFields.map((field) => (
              <div
                key={`${field.sectionId}-${field.id}`}
                className="my-details-field"
              >
                <dt className="my-details-field__main">
                  <span className="my-details-field__label">{field.label}</span>
                  <span className="my-details-field__section">
                    {field.sectionTitle}
                  </span>
                </dt>
                <dd className="my-details-field__action">
                  <span className="sr-only">Missing</span>
                  <button
                    type="button"
                    className="my-details-field__add-btn"
                    aria-label={`Add ${field.label}`}
                    aria-describedby={PLACEHOLDER_NOTE_ID}
                  >
                    Add
                  </button>
                </dd>
              </div>
            ))}
          </dl>
        </QuickLookDisclosure>
      ) : (
        <p className="my-details-quick-look__empty">
          Nothing to edit.
        </p>
      )}
    </section>
  );
}
