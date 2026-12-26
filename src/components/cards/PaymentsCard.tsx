import React, { useState } from 'react';
import { PaymentsFunnelChart } from '../charts/PaymentsFunnelChart';
import { OverflowMenu } from '../common/OverflowMenu';
import { PAYMENT_STAGES } from '../../data/mockData';
import { PaymentFunnelStage } from '../../types';

export const PaymentsCard: React.FC = () => {
  const [selectedStage, setSelectedStage] = useState<PaymentFunnelStage>(
    () => PAYMENT_STAGES.find((s) => s.id === 'successful') ?? PAYMENT_STAGES[0]
  );

  return (
    <div
      className="w-full h-full bg-white rounded-[24px] border border-[var(--brand)]/25 p-3.5 sm:p-4 flex flex-col justify-between gap-3 relative shadow-[0_8px_28px_-6px_rgba(15,23,42,0.12),0_2px_8px_rgba(15,23,42,0.04)]"
      id="card-payments"
    >
      {/* Card Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-[20px] sm:text-[22px] font-[550] tracking-[-0.03em] text-[#111111] leading-none">
          Payments
        </h2>
        <OverflowMenu cardTitle="Payments" />
      </div>

      {/* Main Funnel Visualization */}
      <div className="w-full">
        <PaymentsFunnelChart
          onSelectStage={setSelectedStage}
          selectedStageId={selectedStage.id}
        />
      </div>
    </div>
  );
};
