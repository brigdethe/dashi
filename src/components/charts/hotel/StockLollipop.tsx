import { useMemo } from 'react';
import type { ChartConfiguration, Plugin } from 'chart.js';
import { CHART_FONT, ChartCanvas, ChartLegend, tooltipStyle, type ChartInk } from './ChartCanvas';

interface Item { id: string; name: string; left: number; reorderAt: number }

/** What is left of each item, with a mark where it should be reordered. */
export function StockLollipop({ items }: { items: Item[] }) {
  const config = useMemo(
    () => (ink: ChartInk): ChartConfiguration<'bar'> => {
      const colourOf = (item: Item) => (item.left <= item.reorderAt ? ink.amber : ink.main);
      const heads: Plugin<'bar'> = {
        id: 'heads',
        afterDatasetsDraw(chart) {
          const { ctx, scales } = chart;
          ctx.save();
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.font = `600 11px ${CHART_FONT}`;
          chart.getDatasetMeta(0).data.forEach((stick, index) => {
            const item = items[index];
            const x = scales.x.getPixelForValue(item.left);
            const mark = scales.x.getPixelForValue(item.reorderAt);
            ctx.strokeStyle = ink.red;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(mark, stick.y - 17);
            ctx.lineTo(mark, stick.y + 17);
            ctx.stroke();
            ctx.fillStyle = colourOf(item);
            ctx.beginPath();
            ctx.arc(x, stick.y, 13, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#ffffff';
            if (item.left <= item.reorderAt) ctx.fillStyle = '#111111';
            ctx.fillText(String(item.left), x, stick.y + 0.5);
          });
          ctx.restore();
        },
      };
      return {
        type: 'bar',
        data: { labels: items.map((item) => item.name), datasets: [{ data: items.map((item) => item.left), backgroundColor: items.map(colourOf), barThickness: 4, borderRadius: 2 }] },
        options: {
          indexAxis: 'y',
          layout: { padding: { right: 18 } },
          scales: {
            x: { display: false, min: 0, max: Math.max(...items.map((item) => item.left)) },
            y: { grid: { display: false }, border: { display: false }, ticks: { color: ink.text, padding: 8, font: { family: CHART_FONT, size: 12, weight: 500 } } },
          },
          plugins: { tooltip: { ...tooltipStyle(ink), callbacks: { label: (item) => [`${items[item.dataIndex].left} left`, `Reorder at ${items[item.dataIndex].reorderAt}`] } } },
        },
        plugins: [heads],
      };
    },
    [items],
  );

  return (
    <>
      <ChartLegend items={[{ label: 'Enough left', swatch: 'main' }, { label: 'Running low', swatch: 'amber' }, { label: 'Reorder here', swatch: 'red' }]} />
      <ChartCanvas label={`Stock left: ${items.map((item) => `${item.name} ${item.left}, reorder at ${item.reorderAt}`).join('; ')}`} height={items.length * 46 + 8} maxWidth="30rem" config={config} />
    </>
  );
}
