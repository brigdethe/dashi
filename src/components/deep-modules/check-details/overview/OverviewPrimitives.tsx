import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { DeepModuleButton } from '../../DeepModulePrimitives';

export { DeepModuleSection as OverviewCard } from '../../DeepModulePrimitives';

export const PLACEHOLDER_NOTE_ID = 'check-details-overview-placeholder-note';

interface PlaceholderActionProps {
  children: ReactNode;
  ariaLabel?: string;
  icon?: LucideIcon;
  className?: string;
}

export function PlaceholderAction({
  children,
  ariaLabel,
  icon: Icon,
  className = '',
}: PlaceholderActionProps) {
  return (
    <DeepModuleButton
      variant="text"
      aria-label={ariaLabel}
      aria-describedby={PLACEHOLDER_NOTE_ID}
      className={`overview-action ${className}`}
    >
      <span>{children}</span>
      {Icon ? <Icon className="h-3.5 w-3.5" aria-hidden="true" /> : null}
    </DeepModuleButton>
  );
}

interface IconPlaceholderActionProps {
  label: string;
  icon: LucideIcon;
}

export function IconPlaceholderAction({ label, icon: Icon }: IconPlaceholderActionProps) {
  return (
    <DeepModuleButton
      variant="icon"
      aria-label={label}
      aria-describedby={PLACEHOLDER_NOTE_ID}
      className="overview-icon-action"
    >
      <Icon className="h-[17px] w-[17px]" strokeWidth={2} aria-hidden="true" />
    </DeepModuleButton>
  );
}
