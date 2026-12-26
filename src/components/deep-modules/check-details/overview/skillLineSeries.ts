import type { SkillAssessment } from './types';

export interface SkillLineSeries {
  name: string;
  values: number[];
}

export interface SkillLinePoint {
  x: number;
  y: number;
}

export interface SkillLineColumnValue {
  seriesIndex: number;
  value: number;
}

/** Keeps the curve between its two points, so it never dips below 0% or rises above 100%. */
const within = (value: number, a: number, b: number) =>
  Math.min(Math.max(value, Math.min(a, b)), Math.max(a, b));

const rounded = (value: number) => Number(value.toFixed(3));

export function buildSmoothLinePath(points: SkillLinePoint[]): string {
  if (points.length === 0) return '';

  return points.slice(0, -1).reduce((path, point, index) => {
    const previous = points[index - 1] ?? point;
    const next = points[index + 1];
    const following = points[index + 2] ?? next;
    const controlOne = {
      x: point.x + (next.x - previous.x) / 6,
      y: within(point.y + (next.y - previous.y) / 6, point.y, next.y),
    };
    const controlTwo = {
      x: next.x - (following.x - point.x) / 6,
      y: within(next.y - (following.y - point.y) / 6, point.y, next.y),
    };

    return `${path} C ${rounded(controlOne.x)} ${rounded(controlOne.y)}, ${rounded(controlTwo.x)} ${rounded(controlTwo.y)}, ${rounded(next.x)} ${rounded(next.y)}`;
  }, `M ${rounded(points[0].x)} ${rounded(points[0].y)}`);
}

export function getSkillLinePointX(
  index: number,
  count: number,
  width: number,
  paddingLeft: number,
  paddingRight: number,
): number {
  const chartWidth = width - paddingLeft - paddingRight;
  // Half a step of room on each side, so the first and last labels stay inside the chart.
  return paddingLeft + ((index + 0.5) * chartWidth) / Math.max(count, 1);
}

export function buildSkillLineColumnValues(
  series: SkillLineSeries[],
  pointIndex: number,
): SkillLineColumnValue[] {
  return series.flatMap((item, seriesIndex) => {
    const value = item.values[pointIndex];
    return value === undefined ? [] : [{ seriesIndex, value }];
  });
}

/** One line per name, in the order the periods are given. */
export function buildSkillLineSeries(assessments: SkillAssessment[]): {
  labels: string[];
  series: SkillLineSeries[];
} {
  const names = assessments[0]?.skills.map((skill) => skill.name) ?? [];

  return {
    labels: assessments.map((assessment) => assessment.controlLabel),
    series: names.map((name) => ({
      name,
      values: assessments.map(
        (assessment) => assessment.skills.find((skill) => skill.name === name)?.score ?? 0,
      ),
    })),
  };
}
