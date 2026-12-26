import type {
  MyDetailsBankAccount,
  MyDetailsDependant,
  MyDetailsNextOfKin,
} from '../overview/types';
import { PLACEHOLDER_NOTE_ID } from '../overview/OverviewPrimitives';
import {
  DeepModuleButton,
  DeepModuleSection,
  DeepModuleRecordRow,
} from '../../DeepModulePrimitives';

function AddAction({ label }: { label: string }) {
  return (
    <DeepModuleButton
      variant="text"
      aria-label={label}
      aria-describedby={PLACEHOLDER_NOTE_ID}
      className="my-details-section__edit"
    >
      Add
    </DeepModuleButton>
  );
}

export function MyDetailsSupplementaryCards({
  bankAccounts,
  nextOfKin,
  dependants,
}: {
  bankAccounts: MyDetailsBankAccount[];
  nextOfKin: MyDetailsNextOfKin[];
  dependants: MyDetailsDependant[];
}) {
  return (
    <>
      <DeepModuleSection
        id="my-details-bank-account"
        title="Payment phone"
        className="my-details-supplement"
      >
        <div className="my-details-related-list">
          {bankAccounts.length > 0 ? (
            bankAccounts.map((account) => (
              <DeepModuleRecordRow as="article" key={account.id} className="my-details-related-row">
                <div className="my-details-related-main">
                  <p className="my-details-related-label">{account.bankName}</p>
                  <p className="my-details-related-value">{account.maskedAccountNumber}</p>
                </div>
                <div className="my-details-related-meta">
                  <span className="my-details-related-label">{account.accountName}</span>
                  <span className="my-details-related-label">{account.accountType}</span>
                  <span className="my-details-related-label">{account.currency}</span>
                </div>
              </DeepModuleRecordRow>
            ))
          ) : (
            <p className="my-details-empty">
              No MoMo number yet.
            </p>
          )}
        </div>
      </DeepModuleSection>

      <DeepModuleSection
        id="my-details-next-of-kin"
        title="Others in the room"
        action={
          <AddAction label="Add another guest" />
        }
        className="my-details-supplement"
      >
        {nextOfKin.length > 0 ? (
          <div className="my-details-related-list">
            {nextOfKin.map((person) => (
              <DeepModuleRecordRow as="article" key={person.id} className="my-details-related-row">
                <div className="my-details-related-main">
                  <p className="my-details-related-label">{person.fullName}</p>
                  <p className="my-details-related-value">{person.relationship}</p>
                </div>
                <div className="my-details-related-meta">
                  <span className="my-details-related-label">{person.phone}</span>
                  {person.benefitSharePercent === null ? null : (
                    <span className="my-details-related-label">
                      {person.benefitSharePercent}% of the bill
                    </span>
                  )}
                </div>
              </DeepModuleRecordRow>
            ))}
          </div>
        ) : (
          <p className="my-details-related-label">Nobody else is staying</p>
        )}
      </DeepModuleSection>

      <DeepModuleSection
        id="my-details-dependants"
        title="Preferences"
        action={
          <AddAction label="Add a preference" />
        }
        className="my-details-supplement"
      >
        {dependants.length > 0 ? (
          <div className="my-details-related-list">
            {dependants.map((dependant) => (
              <DeepModuleRecordRow as="article" key={dependant.id} className="my-details-related-row">
                <div className="my-details-related-main">
                  <p className="my-details-related-label">{dependant.fullName}</p>
                  <p className="my-details-related-value">{dependant.relationship}</p>
                </div>
              </DeepModuleRecordRow>
            ))}
          </div>
        ) : (
          <p className="my-details-related-label">Nothing noted yet</p>
        )}
      </DeepModuleSection>
    </>
  );
}
