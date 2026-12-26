export interface OverviewEmployee {
  name: string;
  initials: string;
  avatarUrl: string;
  role: string;
  department: string;
  employeeNumber: string;
  status: string;
  arrives: string;
  leaves: string;
  nights: string;
  adults: string;
  bookedThrough: string;
}

export interface PastStay {
  id: string;
  room: string;
  nights: string;
  paid: string;
  year: number;
}

export interface PersonalDetail {
  id: string;
  label: string;
  value: string;
  isMissing?: boolean;
}

export interface SkillScore {
  name: string;
  score: number;
}

export interface SkillAssessment {
  id: string;
  controlLabel: string;
  detail: string;
  skills: SkillScore[];
}

export interface HoursDay {
  label: string;
  amount: number;
}

export interface HoursPeriod {
  id: string;
  label: string;
  total: number;
  note: string;
  days: HoursDay[];
}

export interface EmployeeDocument {
  id: string;
  name: string;
  extension: string;
  summary: string;
}

export interface CompletionSummary {
  completed: number;
  total: number;
  explanation: string;
  missingItems: string[];
}

export type AttendanceStatus = 'present' | 'remote' | 'late' | 'leave' | 'none';

export interface AttendanceDay {
  day: number;
  status: AttendanceStatus;
}

export interface AttendanceSummary {
  status: Exclude<AttendanceStatus, 'none'>;
  label: string;
  count: number;
}

export interface AttendanceMonth {
  label: string;
  isoMonth: string;
  startsOn: number;
  days: AttendanceDay[];
  summaries: AttendanceSummary[];
}

export interface PayrollLine {
  id: string;
  label: string;
  value: string;
}

export type VerificationLevel =
  | 'self_declared'
  | 'document_verified'
  | 'staff_verified'
  | 'authority_confirmed';

export interface MyDetailsField {
  id: string;
  label: string;
  value: string;
  verificationLevel: VerificationLevel;
  verificationLabel: string;
  selfAssertable: boolean;
  hasHistory?: boolean;
  isMissing?: boolean;
}

export interface MyDetailsSection {
  id: string;
  title: string;
  description: string;
  fields: MyDetailsField[];
}

export interface MyDetailsBankAccount {
  id: string;
  bankName: string;
  maskedAccountNumber: string;
  accountName: string;
  accountType: string;
  currency: string;
  verificationLevel: VerificationLevel;
  verificationLabel: string;
}

export interface MyDetailsNextOfKin {
  id: string;
  fullName: string;
  relationship: string;
  phone: string;
  benefitSharePercent: number | null;
  verificationLevel: VerificationLevel;
  verificationLabel: string;
}

export interface MyDetailsDependant {
  id: string;
  fullName: string;
  relationship: string;
  verificationLevel: VerificationLevel;
  verificationLabel: string;
}

export interface MyDetailsData {
  intro: string;
  sections: MyDetailsSection[];
  bankAccounts: MyDetailsBankAccount[];
  nextOfKin: MyDetailsNextOfKin[];
  dependants: MyDetailsDependant[];
}

export interface CheckDetailsOverviewData {
  employee: OverviewEmployee;
  pastStays: PastStay[];
  personalDetails: PersonalDetail[];
  performanceEmptyState: string;
  hoursPeriods: HoursPeriod[];
  documents: EmployeeDocument[];
  documentOverflowCount?: number;
  completion: CompletionSummary;
  attendance: AttendanceMonth;
  payroll: {
    currencyLabel: string;
    lines: PayrollLine[];
    paid: number;
    owes: number;
  };
  myDetails: MyDetailsData;
}
