/** A few steps, some done. The count is always written beside it. */
export function StepMeter({ done, total, unit = '' }: { done: number; total: number; unit?: string }) {
  return (
    <span className="hotel-steps">
      <span className="hotel-steps__track" aria-hidden="true">
        {Array.from({ length: total }, (_, index) => (
          <span key={index} className={index < done ? 'is-done' : undefined} />
        ))}
      </span>
      <span>{done} of {total}{unit ? ` ${unit}` : ''}</span>
    </span>
  );
}
