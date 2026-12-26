/** Fixed steps, so one very good day does not wash out the rest. */
const STEPS = [
  { from: 1000, label: '1,000 or more' },
  { from: 700, label: '700 to 999' },
  { from: 400, label: '400 to 699' },
  { from: 1, label: 'Under 400' },
  { from: 0, label: 'Nothing' },
];
const levelOf = (amount: number) => STEPS.length - 1 - STEPS.findIndex((step) => amount >= step.from);

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

/** One square per day, darker when more money came in. */
export function MoneyCalendar({ days }: { days: Array<{ id: string; date: string; received: number }> }) {
  const inOrder = [...days].sort((left, right) => left.date.localeCompare(right.date));
  const blanks = inOrder.length ? (new Date(`${inOrder[0].date}T00:00:00Z`).getUTCDay() + 6) % 7 : 0;

  return (
    <figure className="hotel-heat">
      <figcaption className="hotel-heat__title">Money received each day, GH₵</figcaption>
      <div className="hotel-heat__week" aria-hidden="true">{WEEKDAYS.map((day) => <span key={day}>{day}</span>)}</div>
      <ol className="hotel-heat__days">
        {inOrder.map((day, index) => {
          const date = new Date(`${day.date}T00:00:00Z`);
          const name = date.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });
          return (
            <li
              key={day.id}
              className={`hotel-heat__day hotel-heat__day--${levelOf(day.received)}`}
              style={index === 0 ? { gridColumnStart: blanks + 1 } : undefined}
              title={`${name}: GH₵${day.received.toLocaleString('en-GB')}`}
            >
              <span className="hotel-heat__date">{date.getUTCDate()}</span>
              <span>{day.received.toLocaleString('en-GB')}</span>
            </li>
          );
        })}
      </ol>
      <ul className="hotel-legend">
        {[...STEPS].reverse().map((step, level) => (
          <li key={step.label}><span className={`hotel-legend__swatch hotel-heat__day--${level}`} aria-hidden="true" />{step.label}</li>
        ))}
      </ul>
    </figure>
  );
}
