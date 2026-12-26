import { useMemo } from 'react';
import type { ChartConfiguration } from 'chart.js';
import { ChartCanvas, ChartLegend, tooltipStyle, type ChartInk, type LegendItem } from './ChartCanvas';

const STATES = [
  { state: 'Occupied', swatch: 'main' },
  { state: 'Available', swatch: 'mid' },
  { state: 'Needs cleaning', swatch: 'amber' },
  { state: 'Being cleaned', swatch: 'violet' },
  { state: 'Out of service', swatch: 'red' },
] as const satisfies ReadonlyArray<{ state: string; swatch: LegendItem['swatch'] }>;

export function RoomStatusRing({ rooms }: { rooms: Array<{ state: string }> }) {
  const counts = useMemo(() => STATES.map(({ state }) => rooms.filter((room) => room.state === state).length), [rooms]);
  const config = useMemo(
    () => (ink: ChartInk): ChartConfiguration<'doughnut'> => ({
      type: 'doughnut',
      data: {
        labels: STATES.map(({ state }) => state),
        datasets: [{ data: counts, backgroundColor: STATES.map(({ swatch }) => ink[swatch]), borderColor: ink.surface, borderWidth: 2, borderRadius: 5 }],
      },
      options: {
        cutout: '70%',
        plugins: { tooltip: { ...tooltipStyle(ink), callbacks: { title: () => '', label: (item) => `${item.label}: ${item.parsed} of ${rooms.length}` } } },
      },
    }),
    [counts, rooms.length],
  );

  return (
    <div className="hotel-ring">
      <div className="hotel-ring__plot">
        <ChartCanvas label={`${rooms.length} rooms: ${STATES.map(({ state }, index) => `${counts[index]} ${state.toLowerCase()}`).join(', ')}`} height={156} config={config} />
        <p className="hotel-ring__centre"><strong>{Math.round((counts[0] / rooms.length) * 100)}%</strong><span>occupied</span></p>
      </div>
      <ChartLegend stacked items={STATES.map(({ state, swatch }, index) => ({ label: state, swatch, value: counts[index] }))} />
    </div>
  );
}
