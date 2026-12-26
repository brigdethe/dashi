import { FileText } from 'lucide-react';
import type { OpenPayslipModuleProps } from './openPayslipTypes';

export function OpenPayslipModule({ onReturnToMyData }: OpenPayslipModuleProps = {}) {
  return (
    <div className="open-payslip-empty-wrap" aria-label="Receipts">
      <p className="open-payslip-empty-notice">
        Akua Agyeman, room 103. The bill of GH₵700.00 is paid.
      </p>

      <div className="open-payslip-empty-card">
        <div className="open-payslip-empty-icon" aria-hidden="true">
          <FileText size={22} strokeWidth={2} />
        </div>
        <h2 className="open-payslip-empty-title">
          No receipt yet.
        </h2>
        <p className="open-payslip-empty-body">
          The receipt appears here once the guest has checked out.
        </p>
        <button
          type="button"
          onClick={onReturnToMyData}
          className="open-payslip-empty-action"
        >
          Go to departures
        </button>
      </div>
    </div>
  );
}
