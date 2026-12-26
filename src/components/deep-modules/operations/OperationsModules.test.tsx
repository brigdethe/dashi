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

test('keeps Operations tables outside cards', () => {
  for (const [Component] of modules) {
    const markup = renderToStaticMarkup(createElement(Component));
    const cards = markup.match(/<section[^>]*deep-module-card[\s\S]*?<\/section>/g) ?? [];
    for (const card of cards) assert.doesNotMatch(card, /<table/);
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
