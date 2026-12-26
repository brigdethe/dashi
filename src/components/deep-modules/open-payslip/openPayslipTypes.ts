export type PayslipLineCategory = 'earning' | 'deduction' | 'employer_contribution';

export interface PayslipLine {
  id: string;
  code: string;
  label: string;
  category: PayslipLineCategory;
  amount: string;
  source: string;
  calculation: Record<string, unknown>;
}

export interface PublishedPayslip {
  id: string;
  employmentId: string;
  period: string;
  runCode: string;
  payDate: string;
  status: 'published' | 'preview';
  currency: string;
  grossPay: string;
  employeeDeductions: string;
  employerContributions: string;
  netPay: string;
  snapshotHash: string | null;
  warnings: Array<{ code: string; message: string }>;
  lines: PayslipLine[];
}

export interface OpenPayslipData {
  employee: {
    name: string;
    employeeNumber: string;
    jobTitle: string;
  };
  payslips: PublishedPayslip[];
}

export interface OpenPayslipModuleProps {
  data?: OpenPayslipData;
  onDownload?: (payslip: PublishedPayslip) => void;
  onReturnToMyData?: () => void;
}
