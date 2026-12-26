import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  AnalyticsOperationsModule,
  PayrollOperationsModule,
  PolicyStudioModule,
  ReportWriterModule,
} from './OperationsModules';
import { ANALYTICS_METRICS, DECEMBER_MONEY } from './operationsModuleData';
import { REQUEST_TIME_AWAY_FIXTURE } from '../request-time-away/requestTimeAwayData';

const modules = [
  [PayrollOperationsModule, 'Pay runs'],
  [ReportWriterModule, 'Saved reports'],
  [AnalyticsOperationsModule, 'The hotel now'],
  [PolicyStudioModule, 'Before the rule starts'],
] as const;

test('renders each Operations module with a semantic table', () => {
  for (const [Component, heading] of modules) {
    const markup = renderToStaticMarkup(createElement(Component));
    assert.match(markup, new RegExp(heading));
    assert.match(markup, /<table/);
    // Only the chart’s night picker uses pills.
    if (Component !== AnalyticsOperationsModule) assert.doesNotMatch(markup, /rounded-full/);
  }
});

test('uses plain sections, never cards', () => {
  for (const [Component] of modules) {
    const markup = renderToStaticMarkup(createElement(Component));
    assert.doesNotMatch(markup, /deep-module-card|beacon-(primary|nested)-card/);
  }
});

test('shows the hotel’s own records and wording', () => {
  assert.match(renderToStaticMarkup(createElement(PayrollOperationsModule)), /December 2026/);
  assert.match(renderToStaticMarkup(createElement(ReportWriterModule)), /Rooms filled each night/);
  assert.match(renderToStaticMarkup(createElement(AnalyticsOperationsModule)), /How full each room type is/);
  assert.match(renderToStaticMarkup(createElement(PolicyStudioModule)), /Nothing is charged automatically/);
});

test('labels every late check-out control', () => {
  const markup = renderToStaticMarkup(createElement(PolicyStudioModule));
  for (const id of ['policy-after', 'policy-target', 'policy-outcome', 'policy-threshold']) {
    assert.match(markup, new RegExp(`<label[^>]*for="${id}"`));
    assert.match(markup, new RegExp(`<select[^>]*id="${id}"`));
  }
});

test('adds December up to the month total and matches the daily records', () => {
  const total = DECEMBER_MONEY.reduce((sum, period) => sum + period.amount, 0);
  const month = ANALYTICS_METRICS.find((metric) => metric.id === 'month');
  assert.equal(total, Number(month?.value.replace(/[^\d]/g, '')));

  const received = (from: number, to: number) =>
    REQUEST_TIME_AWAY_FIXTURE.historyDays
      .filter((day) => Number(day.date.slice(-2)) >= from && Number(day.date.slice(-2)) <= to)
      .reduce((sum, day) => sum + day.received, 0);
  assert.equal(received(10, 16), DECEMBER_MONEY[2].amount);
  assert.equal(received(17, 23), DECEMBER_MONEY[3].amount);
  assert.equal(received(24, 25), DECEMBER_MONEY[4].amount);
});

test('puts the charts before the numbers in Reports', () => {
  const markup = renderToStaticMarkup(createElement(AnalyticsOperationsModule));
  assert.ok(markup.indexOf('How full each room type is') < markup.indexOf('The hotel now'));
  assert.ok(markup.indexOf('How December added up') < markup.indexOf('The hotel now'));
});
