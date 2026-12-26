import { useMemo } from 'react';
import type { ChartConfiguration } from 'chart.js';
import { CHART_FONT, ChartCanvas, ChartLegend, tooltipStyle, type ChartInk } from './ChartCanvas';

interface Stay { id: string; guest: string; room: string; stage: string; owes: string }
interface Leaf { stay: Stay; amount: number }

const amountOf = (text: string) => Number(text.replace(/[^\d.]/g, ''));
// The library keeps the original record on `_data`: under `raw` when drawing, under `parsed` in tooltips.
const recordIn = (node: unknown) => (node as { _data?: Leaf } | undefined)?._data;
const leafOf = (context: { raw?: unknown }) => recordIn(context.raw);

export function OwedTreemap({ stays }: { stays: Stay[] }) {
  const config = useMemo(
    () => (ink: ChartInk): ChartConfiguration<'treemap'> => {
      const isHere = (context: { raw?: unknown }) => leafOf(context)?.stay.stage === 'In the room';
      return {
        type: 'treemap',
        data: {
          datasets: [{
            data: stays.map((stay) => ({ stay, amount: amountOf(stay.owes) })),
            key: 'amount',
            spacing: 1.5,
            borderWidth: 0,
            borderRadius: 8,
            backgroundColor: (context) => (isHere(context) ? ink.main : ink.pale),
            hoverBackgroundColor: (context) => (isHere(context) ? ink.main : ink.pale),
            labels: {
              display: true,
              align: 'left',
              position: 'top',
              padding: 6,
              overflow: 'cut',
              color: (context) => (isHere(context) ? '#ffffff' : ink.onPale),
              hoverColor: (context) => (isHere(context) ? '#ffffff' : ink.onPale),
              font: [{ family: CHART_FONT, size: 11.5, weight: 600 }, { family: CHART_FONT, size: 11 }],
              formatter: (context) => {
                const leaf = leafOf(context);
                if (!leaf) return '';
                // A cut-off amount would be wrong, so a narrow box says less instead.
                const isNarrow = ((context.raw as { w?: number }).w ?? 0) < 84;
                return isNarrow
                  ? [leaf.stay.guest.split(' ')[0], String(leaf.amount)]
                  : [leaf.stay.guest.replace(/ (\S)\S*$/, ' $1.'), `GH₵${leaf.amount}`];
              },
            },
          }],
        },
        options: {
          plugins: {
            tooltip: {
              ...tooltipStyle(ink),
              callbacks: {
                title: (items) => recordIn(items[0]?.parsed)?.stay.guest ?? '',
                label: (item) => {
                  const stay = recordIn(item.parsed)?.stay;
                  return stay ? [`Owes ${stay.owes}`, `Room ${stay.room}, ${stay.stage.toLowerCase()}`] : '';
                },
              },
            },
          },
        },
      };
    },
    [stays],
  );

  return (
    <>
      <ChartLegend items={[{ label: 'In the room now', swatch: 'main' }, { label: 'Not arrived yet', swatch: 'pale' }]} />
      <ChartCanvas label={`Money owed by stay, largest first: ${stays.map((stay) => `${stay.guest}, room ${stay.room}, ${stay.owes}`).join('; ')}`} height={230} maxWidth="44rem" config={config} />
    </>
  );
}
