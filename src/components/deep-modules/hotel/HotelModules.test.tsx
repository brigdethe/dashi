import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BookingsToCheckModule, DiscountsModule, MinibarModule, ShiftNotesModule } from './HotelModules';

test('renders the four hotel-only panels with their records', () => {
  assert.match(renderToStaticMarkup(createElement(BookingsToCheckModule)), /DEMO48219914/);
  assert.match(renderToStaticMarkup(createElement(MinibarModule)), /Charged to rooms/);
  assert.match(renderToStaticMarkup(createElement(ShiftNotesModule)), /GH₵20\.00 short/);
  assert.match(renderToStaticMarkup(createElement(DiscountsModule)), /No discount codes yet\./);
});

test('never nests a table inside a card', () => {
  for (const Component of [BookingsToCheckModule, DiscountsModule, MinibarModule, ShiftNotesModule]) {
    const markup = renderToStaticMarkup(createElement(Component));
    const cards = markup.match(/<section[^>]*deep-module-card[\s\S]*?<\/section>/g) ?? [];
    for (const card of cards) assert.doesNotMatch(card, /<table/);
  }
});
