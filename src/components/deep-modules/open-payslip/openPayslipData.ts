import type { OpenPayslipData } from './openPayslipTypes';

const sharedLines = [
  { id: 'line-basic', code: 'basic_salary', label: 'Basic salary', category: 'earning' as const, amount: '4300.00', source: 'Salary structure GRADE-STD v4', calculation: { method: 'fixed' } },
  { id: 'line-transport', code: 'transport_allowance', label: 'Transport allowance', category: 'earning' as const, amount: '430.00', source: 'Salary structure GRADE-STD v4', calculation: { method: 'percentage_of_base' } },
  { id: 'line-housing', code: 'housing_allowance', label: 'Housing allowance', category: 'earning' as const, amount: '645.00', source: 'Salary structure GRADE-STD v4', calculation: { method: 'percentage_of_base' } },
  { id: 'line-ssnit', code: 'ssnit_worker', label: 'SSNIT Tier 1 (worker)', category: 'deduction' as const, amount: '236.50', source: 'Ghana pack v3, rule ssnit_worker, effective 2026-01-01', calculation: { method: 'percentage' } },
  { id: 'line-paye', code: 'paye', label: 'PAYE income tax', category: 'deduction' as const, amount: '704.06', source: 'Ghana pack v3, rule paye, effective 2026-01-01', calculation: { method: 'progressive_band' } },
  { id: 'line-tier-2', code: 'pension_tier_2', label: 'Pension Tier 2 (employer)', category: 'employer_contribution' as const, amount: '215.00', source: 'Ghana pack v3, rule pension_tier_2, effective 2026-01-01', calculation: { method: 'percentage' } },
  { id: 'line-ssnit-employer', code: 'ssnit_employer', label: 'SSNIT Tier 1 (employer)', category: 'employer_contribution' as const, amount: '344.00', source: 'Ghana pack v3, rule ssnit_employer, effective 2026-01-01', calculation: { method: 'percentage' } },
];

export const OPEN_PAYSLIP_DATA: OpenPayslipData = {
  employee: {
    name: 'Adwoa Mensah',
    employeeNumber: 'BG-1000',
    jobTitle: 'HR Manager',
  },
  payslips: [
    {
      id: 'res-july-2026', employmentId: 'employment-bg-1000', period: 'July 2026', runCode: 'PR-2026-07-001', payDate: '31 July 2026', status: 'preview', currency: 'GHS', grossPay: '5375.00', employeeDeductions: '940.56', employerContributions: '559.00', netPay: '4434.44', snapshotHash: 'sha256:000000009e3779b1', lines: sharedLines,
      warnings: [{ code: 'unverified_country_pack', message: 'Ghana pack v3 is unverified. Figures are for preview only and are not authoritative.' }],
    },
    {
      id: 'res-june-2026', employmentId: 'employment-bg-1000', period: 'June 2026', runCode: 'PR-2026-06-001', payDate: '30 June 2026', status: 'published', currency: 'GHS', grossPay: '5375.00', employeeDeductions: '940.56', employerContributions: '559.00', netPay: '4434.44', snapshotHash: 'sha256:000000003c6ef362', lines: sharedLines.map((line) => ({ ...line, id: `${line.id}-june` })), warnings: [],
    },
  ],
};
