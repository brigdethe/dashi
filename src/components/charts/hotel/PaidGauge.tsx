import { useMemo } from 'react';
import type { ChartConfiguration } from 'chart.js';
import { ChartCanvas, ChartLegend, tooltipStyle, type ChartInk } from './ChartCanvas';

const money = (amount: number) => `GH₵${amount.toLocaleString('en-GB', { minimumFractionDigits: 2 })}`;

/** How much of one bill has been paid. */
export function PaidGauge({ paid, owes }: { paid: number; owes: number }) {
  const config = useMemo(
    () => (ink: ChartInk): ChartConfiguration<'doughnut'> => ({
      type: 'doughnut',
      data: {
        labels: ['Paid', 'Still owes'],
        datasets: [{ data: [paid, owes], backgroundColor: [ink.main, ink.pale], borderColor: ink.surface, borderWidth: 2, borderRadius: 6 }],
      },
      options: {
        rotation: -90,
        circumference: 180,
        cutout: '76%',
        plugins: { tooltip: { ...tooltipStyle(ink), callbacks: { title: () => '', label: (item) => `${item.label}: ${money(item.parsed)}` } } },
      },
    }),
    [paid, owes],
  );

  return (
    <div className="hotel-gauge">
      <ChartCanvas label={`${money(paid)} paid, ${money(owes)} still owed`} height={104} config={config} />
      <p className="hotel-gauge__centre"><strong>{money(owes)}</strong><span>still owes</span></p>
      <ChartLegend items={[{ label: 'Paid', swatch: 'main', value: money(paid) }, { label: 'Still owes', swatch: 'pale' }]} />
    </div>
  );
}
