import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { RequestLetterModule } from './RequestLetterModule';

test('renders message templates and history without pretending to submit', () => {
  const markup = renderToStaticMarkup(createElement(RequestLetterModule));
  assert.match(markup, /New message/);
  assert.match(markup, /Messages you can send/);
  assert.match(markup, /Sent messages/);
  assert.match(markup, /Booking confirmation/);
  assert.match(markup, /Efua Nyarko/);
  assert.equal((markup.match(/<table/g) ?? []).length, 2);
  assert.match(markup, /disabled=""/);
});
