import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { nightsBetween, RequestTimeAwayModule } from './RequestTimeAwayModule';

test('renders the booking form beside rooms, prices, bookings, and deposits', () => {
  const markup = renderToStaticMarkup(createElement(RequestTimeAwayModule));

  for (const text of ['New booking', 'Past days', 'Book a room', 'Check-in', 'Check-out', 'Create reservation', 'Rooms and bookings', 'Free tonight', 'Prices', 'New bookings', 'Deposits received']) {
    assert.match(markup, new RegExp(text));
  }
  assert.match(markup, /Junior Suite/);
  assert.match(markup, /Full/);
  assert.match(markup, /GH₵380\.00/);
});

test('counts nights only when check-out is after check-in', () => {
  assert.equal(nightsBetween('2026-12-25', '2026-12-27'), 2);
  assert.equal(nightsBetween('2026-12-30', '2027-01-01'), 2);
  assert.equal(nightsBetween('2026-12-27', '2026-12-27'), null);
  assert.equal(nightsBetween('2026-12-27', '2026-12-25'), null);
  assert.equal(nightsBetween('', '2026-12-25'), null);
});

test('renders Past days as a full-width table with a day filter', () => {
  const markup = renderToStaticMarkup(createElement(RequestTimeAwayModule, { initialTab: 'Past days' }));

  for (const text of ['7 days', '30 days', 'Custom', 'Arrived', 'Left', 'Rooms taken', 'Received', 'Busy', 'Quiet', '5 of 11', 'GH₵2,344\\.00']) {
    assert.match(markup, new RegExp(text));
  }
  assert.doesNotMatch(markup, /time-away__split/);
  assert.doesNotMatch(markup, /Rooms and bookings/);
});
