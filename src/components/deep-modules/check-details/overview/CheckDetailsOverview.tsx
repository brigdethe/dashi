import type { CheckDetailsOverviewData } from './types';
import { checkDetailsOverviewData } from './overviewData';
import { PLACEHOLDER_NOTE_ID } from './OverviewPrimitives';
import { EmployeeProfileSection, GuestHeading } from './IdentityDetailsSections';
import { DocumentsSection, HoursLoggedSection } from './HoursDocumentsSections';
import {
  AttendanceSection,
  MissingInformationSection,
} from './CompletionAttendanceSections';
import { PayrollSummarySection } from './PayrollServiceSections';

interface CheckDetailsOverviewProps {
  data?: CheckDetailsOverviewData;
  onOpenMyDetails?: () => void;
}

export function CheckDetailsOverview({
  data = checkDetailsOverviewData,
  onOpenMyDetails,
}: CheckDetailsOverviewProps) {
  return (
    <div
      role="region"
      aria-labelledby="nav-item-overview"
      className="check-details-overview"
    >
      <p id={PLACEHOLDER_NOTE_ID} className="sr-only">
        This is a preview action. It does not navigate, download files, or change the guest’s record.
      </p>

      <GuestHeading employee={data.employee} />

      <div className="overview-grid overview-grid--pair">
        <HoursLoggedSection periods={data.hoursPeriods} />
        <PayrollSummarySection payroll={data.payroll} />
      </div>

      <div className="overview-profile-layout">
        <div className="overview-profile-layout__primary">
          <AttendanceSection attendance={data.attendance} />
        </div>
        <div className="overview-profile-layout__secondary">
          <DocumentsSection
            documents={data.documents}
            overflowCount={data.documentOverflowCount}
          />
        </div>
      </div>

      <div className="overview-profile-layout">
        <div className="overview-profile-layout__primary">
          <EmployeeProfileSection
            employee={data.employee}
            personalDetails={data.personalDetails}
            pastStays={data.pastStays}
          />
        </div>
        <div className="overview-profile-layout__secondary">
          <MissingInformationSection
            summary={data.completion}
            onOpenMyDetails={onOpenMyDetails}
          />
        </div>
      </div>
    </div>
  );
}
