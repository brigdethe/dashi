import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { SkillLineChart } from './SkillLineChart';
import {
  buildSkillLineColumnValues,
  buildSkillLineSeries,
  buildSmoothLinePath,
  getSkillLinePointX,
} from './skillLineSeries';
import type { SkillAssessment } from './types';

const assessments: SkillAssessment[] = [
  {
    id: '2026',
    controlLabel: '2026',
    detail: 'Annual review',
    skills: [
      { name: 'Coaching', score: 36 },
      { name: 'Payroll', score: 74 },
    ],
  },
  {
    id: '2019-baseline',
    controlLabel: '2019 baseline',
    detail: 'Baseline',
    skills: [
      { name: 'Coaching', score: 31 },
      { name: 'Payroll', score: 67 },
    ],
  },
];

test('builds one line per name, in the order given', () => {
  const result = buildSkillLineSeries(assessments);

  assert.deepEqual(result.labels, ['2026', '2019 baseline']);
  assert.deepEqual(result.series, [
    { name: 'Coaching', values: [36, 31] },
    { name: 'Payroll', values: [74, 67] },
  ]);
});

test('leaves half a step before the first point and after the last', () => {
  assert.equal(getSkillLinePointX(0, 4, 620, 28, 10), 100.75);
  assert.equal(getSkillLinePointX(3, 4, 620, 28, 10), 537.25);
});

test('builds a curve that never goes past its points', () => {
  const path = buildSmoothLinePath([
    { x: 0, y: 100 },
    { x: 10, y: 50 },
    { x: 20, y: 60 },
  ]);

  assert.equal(
    path,
    'M 0 100 C 1.667 91.667, 6.667 56.667, 10 50 C 13.333 50, 18.333 58.333, 20 60',
  );
});

test('returns every series value for one hovered year column', () => {
  assert.deepEqual(
    buildSkillLineColumnValues(
      [
        { name: 'Coaching', values: [31, 35, 36] },
        { name: 'Payroll', values: [67, 70, 74] },
      ],
      1,
    ),
    [
      { seriesIndex: 0, value: 35 },
      { seriesIndex: 1, value: 70 },
    ],
  );
});

test('exposes one keyboard-focusable column summary for every assessment year', () => {
  const markup = renderToStaticMarkup(createElement(SkillLineChart, { assessments }));

  assert.match(
    markup,
    /aria-label="2019 baseline: Coaching 31% full; Payroll 67% full"/,
  );
  assert.match(
    markup,
    /aria-label="2026: Coaching 36% full; Payroll 74% full"/,
  );
  assert.equal((markup.match(/tabindex="0"/g) ?? []).length, 2);
});
