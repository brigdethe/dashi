import React from 'react';
import { Check } from 'lucide-react';

interface NeedsAttentionProps {
  attentionCount?: number;
}

export const NeedsAttention: React.FC<NeedsAttentionProps> = ({ attentionCount = 0 }) => {
  const hasAttention = attentionCount > 0;

  return (
    <div
      className="dashboard-needs-attention beacon-type-compact-control beacon-text-primary absolute right-1 top-[64px] inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap leading-none"
      aria-label={hasAttention ? `${attentionCount} items need your attention` : "You're all caught up"}
    >
      {hasAttention ? (
        <>
          <span>Needs attention</span>
          <span className="beacon-type-counter flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#DC2626] px-1 tabular-nums text-white shadow-[0_1px_3px_rgba(220,38,38,0.35)]">
            {attentionCount}
          </span>
        </>
      ) : (
        <>
          <span>You're all caught up</span>
          <Check className="needs-attention-check h-[20px] w-[20px] stroke-[2.5]" aria-hidden="true" />
        </>
      )}
    </div>
  );
};
