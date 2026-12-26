import { useEffect, useRef, useState } from 'react';
import {
  ArcElement,
  BarController,
  BarElement,
  CategoryScale,
  Chart,
  DoughnutController,
  LinearScale,
  Tooltip,
  type ChartConfiguration,
  type ChartOptions,
  type ChartType,
} from 'chart.js';
import { readColour } from '../../../styles/readColour';
import { TreemapController, TreemapElement } from 'chartjs-chart-treemap';

Chart.register(
  ArcElement,
  BarController,
  BarElement,
  CategoryScale,
  DoughnutController,
  LinearScale,
  Tooltip,
  TreemapController,
  TreemapElement,
);

/** The app's own colours, for drawing on a canvas. */
export interface ChartInk {
  text: string;
  muted: string;
  grid: string;
  surface: string;
  main: string;
  mid: string;
  pale: string;
  onPale: string;
  amber: string;
  violet: string;
  red: string;
}

function readInk(isDark: boolean): ChartInk {
  return {
    text: isDark ? '#f3f4f6' : '#111111',
    muted: isDark ? '#9ca3af' : '#737373',
    grid: isDark ? 'rgb(255 255 255 / 0.08)' : 'rgb(15 23 42 / 0.08)',
    surface: isDark ? '#1c2230' : '#ffffff',
    main: readColour('--brand'),
    mid: readColour(isDark ? '--brand-bright' : '--brand-mid'),
    pale: readColour(isDark ? '--brand-night' : '--brand-pale'),
    onPale: readColour(isDark ? '--brand-pale' : '--brand-deep'),
    amber: isDark ? '#d97706' : '#f59e0b',
    violet: '#8b5cf6',
    red: '#dc2626',
  };
}

export const CHART_FONT = 'Haffer, Arial, sans-serif';

/** Follows the dark mode switch, which sets a class on the board. */
function useIsDark() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const board = document.querySelector('.dashboard-embed');
    if (!board) return;
    const read = () => setIsDark(board.classList.contains('dark'));
    const observer = new MutationObserver(read);
    observer.observe(board, { attributes: true, attributeFilter: ['class'] });
    read();
    return () => observer.disconnect();
  }, []);

  return isDark;
}

export function tooltipStyle(ink: ChartInk) {
  return {
    backgroundColor: ink.surface,
    borderColor: ink.grid,
    borderWidth: 1,
    titleColor: ink.text,
    bodyColor: ink.muted,
    titleFont: { family: CHART_FONT, size: 12, weight: 600 as const },
    bodyFont: { family: CHART_FONT, size: 11.5 },
    padding: 10,
    cornerRadius: 10,
    displayColors: false,
  };
}

interface ChartCanvasProps<T extends ChartType> {
  /** Says in words what the chart shows, for people who cannot see it. */
  label: string;
  height: number;
  /** The widest it should grow in a widened panel. */
  maxWidth?: string;
  /** Keep this function stable (outside the component, or memoised): a new one redraws the chart. */
  config: (ink: ChartInk) => ChartConfiguration<T>;
}

export function ChartCanvas<T extends ChartType>({ label, height, maxWidth = '60rem', config }: ChartCanvasProps<T>) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDark = useIsDark();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const { options, ...rest } = config(readInk(isDark));
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const chart = new Chart(canvas, {
      ...rest,
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: calm ? false : { duration: 500 },
        ...options,
      } as ChartOptions<T>,
    } as ChartConfiguration<T>);
    return () => chart.destroy();
  }, [config, isDark]);

  return (
    <div className="hotel-chart" style={{ height, maxWidth }}>
      <canvas ref={canvasRef} role="img" aria-label={label} />
    </div>
  );
}

export interface LegendItem {
  label: string;
  value?: string | number;
  swatch: 'main' | 'mid' | 'pale' | 'outline' | 'amber' | 'violet' | 'red' | 'now';
}

export function ChartLegend({ items, stacked = false }: { items: LegendItem[]; stacked?: boolean }) {
  return (
    <ul className={`hotel-legend ${stacked ? 'hotel-legend--stacked' : ''}`}>
      {items.map((item) => (
        <li key={item.label}>
          <span className={`hotel-legend__swatch hotel-legend__swatch--${item.swatch}`} aria-hidden="true" />
          <span>{item.label}</span>
          {item.value === undefined ? null : <strong>{item.value}</strong>}
        </li>
      ))}
    </ul>
  );
}
