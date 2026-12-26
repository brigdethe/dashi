import React, { useId, useLayoutEffect, useMemo, useRef, useState } from 'react';

export interface BlockGraphDatum {
  label: string;
  value: number;
}

export interface BlockGraphPoint {
  x: number;
  y: number;
}

interface BlockGraphProps {
  data: BlockGraphDatum[];
  color: string;
  defaultIndex?: number;
  domain?: [number, number];
  /** Fill the parent, drawing at its real size so text and lines never stretch. */
  fill?: boolean;
  formatValue?: (value: number, datum?: BlockGraphDatum) => string;
  height?: number;
  points?: BlockGraphPoint[];
  showAxes?: boolean;
  showLabels?: boolean;
}

function createStairPoints(data: BlockGraphDatum[]): BlockGraphPoint[] {
  if (data.length === 0) return [];
  if (data.length === 1) return [{ x: 0.5, y: data[0].value }];

  const points: BlockGraphPoint[] = [{ x: 0, y: data[0].value }];
  for (let index = 1; index < data.length; index += 1) {
    // Put each vertical transition between day slots, not on a day label.
    // This keeps the previous and next values from appearing to share a day.
    const boundaryX = (index - 0.5) / (data.length - 1);
    points.push(
      { x: boundaryX, y: data[index - 1].value },
      { x: boundaryX, y: data[index].value },
    );
  }
  points.push({ x: 1, y: data[data.length - 1].value });
  return points;
}

export const BlockGraph: React.FC<BlockGraphProps> = ({
  color,
  data,
  defaultIndex = 0,
  domain,
  fill = false,
  formatValue = (value: number, _datum?: BlockGraphDatum) => `${Math.round(value)}`,
  height: fixedHeight = 108,
  points,
  showAxes = false,
  showLabels = true,
}) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const gradientId = `block-graph-${useId().replace(/:/g, '')}`;
  const [cursorNormX, setCursorNormX] = useState<number | null>(null);
  const [size, setSize] = useState({ width: 360, height: fixedHeight });
  const width = fill ? size.width : 360;
  const height = fill ? size.height : fixedHeight;

  useLayoutEffect(() => {
    const chart = chartRef.current;
    if (!fill || !chart) return;
    const measure = () => {
      if (chart.clientWidth && chart.clientHeight) {
        setSize({ width: chart.clientWidth, height: chart.clientHeight });
      }
    };
    const observer = new ResizeObserver(measure);
    observer.observe(chart);
    measure();
    return () => observer.disconnect();
  }, [fill]);

  const paddingLeft = showAxes ? 30 : 12;
  const paddingRight = showAxes ? 8 : 12;
  const paddingTop = showLabels ? 24 : 14;
  const paddingBottom = showLabels || showAxes ? 14 : 5;
  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;
  const stairs = useMemo(() => points ?? createStairPoints(data), [data, points]);
  const values = data.map((item) => item.value);
  const dataMin = values.length > 0 ? Math.min(...values) : 0;
  const dataMax = values.length > 0 ? Math.max(...values) : 1;
  const minValue = domain?.[0] ?? Math.min(0, dataMin);
  const maxValue = domain?.[1] ?? Math.max(dataMax, minValue + 1);

  const getY = (value: number) => {
    const normalized = (value - minValue) / (maxValue - minValue);
    return paddingTop + chartHeight * (1 - normalized);
  };
  const getX = (normalizedX: number) => paddingLeft + chartWidth * normalizedX;
  const getStaircaseY = (normalizedX: number) => {
    for (let index = stairs.length - 2; index >= 0; index -= 1) {
      const start = stairs[index];
      const end = stairs[index + 1];
      if (start.y === end.y && normalizedX >= start.x && normalizedX <= end.x) {
        return start.y;
      }
    }
    return stairs.at(-1)?.y ?? 0;
  };

  const path = stairs
    .map((point, index) => `${index === 0 ? 'M' : 'L'} ${getX(point.x)} ${getY(point.y)}`)
    .join(' ');
  const safeDefaultIndex = Math.min(Math.max(defaultIndex, 0), Math.max(data.length - 1, 0));
  const defaultNormX = data.length <= 1 ? 0.5 : safeDefaultIndex / (data.length - 1);
  const activeNormX = cursorNormX ?? defaultNormX;
  const activeValue = getStaircaseY(activeNormX);
  const markerX = getX(activeNormX);
  const markerY = getY(activeValue);
  const nearestIndex = Math.min(
    Math.max(data.length - 1, 0),
    Math.max(0, Math.round(activeNormX * Math.max(data.length - 1, 0)))
  );

  const handlePointerMove = (clientX: number) => {
    const bounds = chartRef.current?.getBoundingClientRect();
    if (!bounds || bounds.width <= 0) return;
    const localX = ((clientX - bounds.left) / bounds.width) * width;
    setCursorNormX(Math.min(1, Math.max(0, (localX - paddingLeft) / chartWidth)));
  };

  if (data.length === 0 || stairs.length === 0) return null;

  return (
    <div
      ref={chartRef}
      className={`relative w-full cursor-crosshair select-none ${fill ? 'h-full' : ''}`}
      onMouseMove={(event) => handlePointerMove(event.clientX)}
      onMouseLeave={() => setCursorNormX(null)}
      onTouchMove={(event) => {
        if (event.touches[0]) handlePointerMove(event.touches[0].clientX);
      }}
      onTouchEnd={() => setCursorNormX(null)}
    >
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className={`${fill ? 'absolute inset-0 h-full' : 'h-auto'} w-full overflow-hidden`}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1={paddingTop} x2="0" y2={height - paddingBottom} gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={color} stopOpacity="0.45" />
            <stop offset="60%" stopColor={color} stopOpacity="0.25" />
            <stop offset="100%" stopColor={color} stopOpacity="0.06" />
          </linearGradient>
        </defs>

        {Array.from({ length: 53 }, (_, index) => {
          const normalizedX = index / 52;
          return (
            <line
              key={index}
              x1={getX(normalizedX)}
              y1={getY(getStaircaseY(normalizedX))}
              x2={getX(normalizedX)}
              y2={height - paddingBottom}
              stroke={`url(#${gradientId})`}
              strokeWidth="2"
            />
          );
        })}

        <path d={path} fill="none" stroke={color} strokeWidth="2.8" strokeLinecap="square" strokeLinejoin="miter" />
        <line x1={paddingLeft} y1={height - paddingBottom} x2={width - paddingRight} y2={height - paddingBottom} stroke="#EFEFEF" strokeWidth="1" />
        <circle cx={markerX} cy={markerY} r="3.5" fill={color} stroke="#FFFFFF" strokeWidth="1.5" />

        {showAxes ? (
          <g
            className="fill-[#737373] dark:fill-[#D1D5DB]"
            fontFamily="Haffer, Arial, sans-serif"
            fontSize="var(--beacon-type-chart-label)"
          >
            <text x="2" y={paddingTop + 3}>{Math.round(maxValue)}</text>
            <text x="2" y={height - paddingBottom}>{Math.round(minValue)}</text>
            {data.map((item, index) => (
              <text
                key={item.label}
                x={getX(data.length <= 1 ? 0.5 : index / (data.length - 1))}
                y={height - 2}
                textAnchor="middle"
              >
                {item.label}
              </text>
            ))}
          </g>
        ) : null}
      </svg>

      <div
        className="pointer-events-none absolute z-10"
        style={{
          left: `${(markerX / width) * 100}%`,
          top: `${(markerY / height) * 100}%`,
          // Slides from left- to right-aligned, so the label stays inside the card at both ends.
          transform: `translate(${-activeNormX * 100}%, -135%)`,
        }}
      >
        <div className="beacon-type-chart-tooltip flex items-center justify-center whitespace-nowrap rounded-full border border-[var(--brand)]/25 bg-white px-2 py-1 text-[#111111] shadow-[0_4px_16px_color-mix(in_srgb,var(--brand)_18%,transparent),0_1px_4px_rgba(0,0,0,0.06)] dark:border-white/10 dark:bg-[#1F2937] dark:text-[#F3F4F6]">
          {formatValue(activeValue, data[nearestIndex])}
        </div>
      </div>

      {showLabels ? (
        <div className="flex items-center justify-between px-2 pt-2 text-[12px] font-normal text-[#9CA3AF]">
          {data.map((item, index) => (
            <span key={item.label} className={`pointer-events-none py-0.5 leading-none ${index === nearestIndex && cursorNormX !== null ? 'font-medium text-[#111111] dark:text-[#F3F4F6]' : ''}`}>
              {item.label}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
};
