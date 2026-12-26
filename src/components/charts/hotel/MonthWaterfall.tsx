import { useMemo } from 'react';
import type { ChartConfiguration, Plugin } from 'chart.js';
import { CHART_FONT, ChartCanvas, tooltipStyle, type ChartInk } from './ChartCanvas';

/** Each period adds to the last, and the final column is the month so far. */
export function MonthWaterfall({ periods }: { periods: ReadonlyArray<{ label: string; amount: number }> }) {
  const total = periods.reduce((sum, period) => sum + period.amount, 0);
  const config = useMemo(() => {
    let running = 0;
    const steps: Array<[number, number]> = periods.map(({ amount }) => [running, (running += amount)]);
    const bars: Array<[number, number]> = [...steps, [0, running]];

    return (ink: ChartInk): ChartConfiguration<'bar', Array<[number, number]>> => {
      const labelsAndJoins: Plugin<'bar'> = {
        id: 'labelsAndJoins',
        afterDatasetsDraw(chart) {
          const { ctx, scales } = chart;
          const columns = chart.getDatasetMeta(0).data;
          ctx.save();
          ctx.textAlign = 'center';
          ctx.font = `600 11px ${CHART_FONT}`;
          bars.forEach(([from, to], index) => {
            const top = scales.y.getPixelForValue(to);
            ctx.fillStyle = ink.text;
            ctx.fillText(`${index < steps.length ? '+' : ''}${(to - from).toLocaleString('en-GB')}`, columns[index].x, top - 7);
            const next = columns[index + 1];
            if (!next) return;
            const half = (columns[index] as unknown as { width: number }).width / 2;
            ctx.strokeStyle = ink.muted;
            ctx.lineWidth = 1;
            ctx.setLineDash([2, 3]);
            ctx.beginPath();
            ctx.moveTo(columns[index].x + half, top);
            ctx.lineTo(next.x - half, top);
            ctx.stroke();
          });
          ctx.restore();
        },
      };

      return {
        type: 'bar',
        data: {
          labels: [...periods.map((period) => period.label), 'So far'],
          datasets: [{
            data: bars,
            backgroundColor: bars.map((_, index) => (index < steps.length ? ink.mid : ink.main)),
            borderRadius: 6,
            borderSkipped: false,
            maxBarThickness: 64,
            categoryPercentage: 0.8,
          }],
        },
        options: {
          layout: { padding: { top: 20 } },
          scales: {
            x: { grid: { display: false }, border: { color: ink.grid }, ticks: { autoSkip: false, maxRotation: 0, color: ink.muted, font: { family: CHART_FONT, size: 11 } } },
            y: { display: false, beginAtZero: true },
          },
          plugins: {
            tooltip: {
              ...tooltipStyle(ink),
              callbacks: {
                title: (items) => (items[0].dataIndex < steps.length ? `${items[0].label} Dec` : 'December so far'),
                label: (item) => {
                  const [from, to] = bars[item.dataIndex];
                  return item.dataIndex < steps.length ? [`Received GH₵${(to - from).toLocaleString('en-GB')}`, `Running total GH₵${to.toLocaleString('en-GB')}`] : `GH₵${to.toLocaleString('en-GB')}`;
                },
              },
            },
          },
        },
        plugins: [labelsAndJoins],
      };
    };
  }, [periods]);

  return (
    <ChartCanvas
      label={`Money received in December, GH₵: ${periods.map((period) => `${period.label} Dec ${period.amount.toLocaleString('en-GB')}`).join(', ')}. So far ${total.toLocaleString('en-GB')}.`}
      height={230}
      maxWidth="44rem"
      config={config as never}
    />
  );
}
