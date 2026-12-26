import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { OpenPayslipModule } from './OpenPayslipModule';

test('renders the signature empty state until the guest has checked out', () => {
  const markup = renderToStaticMarkup(createElement(OpenPayslipModule));
  assert.match(markup, /No receipt yet\./);
  assert.match(markup, /The receipt appears here once the guest has checked out\./);
  assert.match(markup, /Go to departures/);
  assert.match(markup, /Akua Agyeman, room 103/);
  assert.doesNotMatch(markup, /Period archive/);
  assert.doesNotMatch(markup, /Pay summary/);
});
