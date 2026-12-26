import { motion } from 'motion/react';
import { useState } from 'react';
import {
  buildSkillLineColumnValues,
  buildSkillLineSeries,
  buildSmoothLinePath,
  getSkillLinePointX,
} from './skillLineSeries';
import type { SkillAssessment } from './types';

const SERIES_COLORS = ['var(--brand)', '#F97316', '#8B5CF6', '#E11D48', '#64748B', '#06B6D4'];
const WIDTH = 620;
const HEIGHT = 150;
const PADDING = { top: 8, right: 10, bottom: 22, left: 28 };
const Y_TICKS = [100, 75, 50, 25, 0];

const pointX = (index: number, count: number) =>
  getSkillLinePointX(index, count, WIDTH, PADDING.left, PADDING.right);

const pointY = (value: number) =>
  PADDING.top + ((100 - value) / 100) * (HEIGHT - PADDING.top - PADDING.bottom);

const smoothPath = (values: number[]) => {
  const points = values.map((value, index) => ({
    x: pointX(index, values.length),
    y: pointY(value),
  }));
  return buildSmoothLinePath(points);
};

export function SkillLineChart({ assessments }: { assessments: SkillAssessment[] }) {
  const { labels, series } = buildSkillLineSeries(assessments);
  const [activePointIndex, setActivePointIndex] = useState<number | null>(null);
  const activeColumn = activePointIndex === null
    ? []
    : buildSkillLineColumnValues(series, activePointIndex);
  const activeX = activePointIndex === null
    ? null
    : pointX(activePointIndex, labels.length);
  const activeTooltipAlignment = activePointIndex === labels.length - 1
    ? 'end'
    : activePointIndex === 0
      ? 'start'
      : 'center';

  return (
    <div className="overview-skill-line-chart">
      <ul aria-label="Room types" className="overview-skill-line-chart__legend">
        {series.map((item, index) => (
          <li
            key={item.name}
            className="overview-skill-line-chart__legend-item"
          >
            <span aria-hidden="true" style={{ backgroundColor: SERIES_COLORS[index] }} />
            <span>{item.name}</span>
          </li>
        ))}
      </ul>

      <ul className="sr-only">
        {series.flatMap((item) =>
          item.values.map((value, pointIndex) => (
            <li key={`${item.name}-${labels[pointIndex]}`}>
              {item.name}, {labels[pointIndex]}: {value}% full
            </li>
          )),
        )}
      </ul>

      <div className="overview-skill-line-chart__plot">
        <svg
          aria-label="How full each room type is, by night"
          onMouseLeave={() => setActivePointIndex(null)}
          preserveAspectRatio="none"
          role="img"
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        >
          {Y_TICKS.map((tick) => {
            const y = pointY(tick);
            return (
              <g key={tick}>
                <text x={PADDING.left - 7} y={y + 3} textAnchor="end">{tick}</text>
                <line x1={PADDING.left} x2={WIDTH - PADDING.right} y1={y} y2={y} />
              </g>
            );
          })}

          {labels.map((label, index) => {
            return (
              <text
                key={label}
                className="overview-skill-line-chart__year"
                dominantBaseline="hanging"
                textAnchor="middle"
                x={pointX(index, labels.length)}
                y={HEIGHT - 13}
              >
                {label}
              </text>
            );
          })}

          {series.map((item, seriesIndex) => {
            const color = SERIES_COLORS[seriesIndex];
            const path = smoothPath(item.values);

            return (
              <g key={item.name}>
                <motion.path
                  animate={{ pathLength: 1 }}
                  className="overview-skill-line-chart__line"
                  d={path}
                  fill="none"
                  initial={{ pathLength: 0 }}
                  stroke={color}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                />
                {item.values.map((value, pointIndex) => (
                  <circle
                    key={`${item.name}-${labels[pointIndex]}`}
                    className="overview-skill-line-chart__point overview-skill-line-chart__point-target"
                    cx={pointX(pointIndex, labels.length)}
                    cy={pointY(value)}
                    fill={color}
                    r={2.75}
                  />
                ))}
              </g>
            );
          })}

          {activePointIndex !== null && activeX !== null ? (
            <g aria-hidden="true" className="overview-skill-line-chart__active-column">
              <line
                className="overview-skill-line-chart__guide"
                x1={activeX}
                x2={activeX}
                y1={PADDING.top}
                y2={HEIGHT - PADDING.bottom}
              />
              {activeColumn.map(({ seriesIndex, value }) => (
                <circle
                  key={series[seriesIndex].name}
                  className="overview-skill-line-chart__active-point"
                  cx={activeX}
                  cy={pointY(value)}
                  fill="#FFFFFF"
                  r={4.25}
                  stroke={SERIES_COLORS[seriesIndex]}
                />
              ))}
              <g
                className="overview-skill-line-chart__active-year"
                transform={`translate(${Math.min(Math.max(activeX, 21), WIDTH - 21)} ${HEIGHT - 18})`}
              >
                <rect x={-19} y={0} width={38} height={17} rx={3} />
                <text x={0} y={12} textAnchor="middle">
                  {labels[activePointIndex]}
                </text>
              </g>
            </g>
          ) : null}

          {labels.map((label, index) => {
            const x = pointX(index, labels.length);
            const previousX = index === 0 ? PADDING.left : pointX(index - 1, labels.length);
            const nextX = index === labels.length - 1
              ? WIDTH - PADDING.right
              : pointX(index + 1, labels.length);
            const left = index === 0 ? (PADDING.left + x) / 2 : (previousX + x) / 2;
            const right = index === labels.length - 1
              ? WIDTH - PADDING.right
              : (x + nextX) / 2;
            const summary = buildSkillLineColumnValues(series, index)
              .map(({ seriesIndex, value }) => `${series[seriesIndex].name} ${value}% full`)
              .join('; ');

            return (
              <rect
                key={`${label}-target`}
                aria-label={`${label}: ${summary}`}
                className="overview-skill-line-chart__column-target"
                fill="transparent"
                height={HEIGHT - PADDING.top}
                onBlur={() => setActivePointIndex(null)}
                onFocus={() => setActivePointIndex(index)}
                onMouseEnter={() => setActivePointIndex(index)}
                role="img"
                tabIndex={0}
                width={Math.max(right - left, 1)}
                x={left}
                y={PADDING.top}
              />
            );
          })}
        </svg>

        {activePointIndex !== null && activeX !== null ? (
          <div
            className="overview-skill-line-chart__tooltip"
            data-align={activeTooltipAlignment}
            role="tooltip"
            style={{ left: `${(activeX / WIDTH) * 100}%` }}
          >
            <p className="overview-skill-line-chart__tooltip-year">
              {labels[activePointIndex]}
            </p>
            <ul className="overview-skill-line-chart__tooltip-list">
            {activeColumn.map(({ seriesIndex, value }) => (
              <li
                key={series[seriesIndex].name}
                className="overview-skill-line-chart__tooltip-row"
              >
                <span
                  aria-hidden="true"
                  className="overview-skill-line-chart__tooltip-dot"
                  style={{ backgroundColor: SERIES_COLORS[seriesIndex] }}
                />
                <span className="overview-skill-line-chart__tooltip-name">
                  {series[seriesIndex].name}
                </span>
                <span className="overview-skill-line-chart__tooltip-value">{value}%</span>
              </li>
            ))}
            </ul>
          </div>
        ) : null}
      </div>
    </div>
  );
}
