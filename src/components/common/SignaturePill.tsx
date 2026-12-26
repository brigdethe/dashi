import React from 'react';
import { motion, type Transition } from 'motion/react';

/** Shared spring for sliding selection pills across BeaconOS chrome. */
export const SIGNATURE_PILL_TRANSITION: Transition = {
  type: 'spring',
  stiffness: 420,
  damping: 34,
  mass: 0.7,
};

export type SignaturePillVariant = 'brand' | 'surface';

export interface SignaturePillProps {
  /** Unique per nav group so pills don't animate across unrelated lists. */
  layoutId: string;
  /**
   * `brand` — signature blue (TopTab, filters).
   * `surface` — white lift (sidebar over glass).
   */
  variant?: SignaturePillVariant;
  className?: string;
}

const VARIANT_CLASS: Record<SignaturePillVariant, string> = {
  brand:
    'bg-[var(--brand)] shadow-[0_1px_3px_color-mix(in_srgb,var(--brand)_35%,transparent)]',
  surface:
    'bg-white shadow-[0_8px_20px_-12px_rgba(17,17,17,0.45)]',
};

/** Sliding selection pill — BeaconOS signature motion. */
export const SignaturePill: React.FC<SignaturePillProps> = ({
  layoutId,
  variant = 'brand',
  className = '',
}) => (
  <motion.span
    layoutId={layoutId}
    className={`absolute inset-0 -z-10 rounded-full ${VARIANT_CLASS[variant]} ${className}`.trim()}
    transition={SIGNATURE_PILL_TRANSITION}
  />
);
