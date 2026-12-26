import assert from 'node:assert/strict';
import test from 'node:test';
import { renderToStaticMarkup } from 'react-dom/server';
import { PrivacyTab } from './PrivacyTab';

test('renders Privacy tab with 11:9 layout, summary cards, and What we hold subview', () => {
  const markup = renderToStaticMarkup(
    <PrivacyTab recordTabs={<div>Record tabs</div>} />,
  );

  // Structural markers
  assert.match(markup, /privacy-tab__aside/);
  assert.match(markup, /privacy-tab__main/);
  assert.match(markup, /id="privacy-sections-nav-title"/);
  assert.match(markup, /id="privacy-act843-notice-title"/);
  assert.match(markup, /id="privacy-metrics-summary-title"/);
  assert.match(markup, /Record tabs/);

  // Default subview: What we hold (identity + pay open, other sections collapsed)
  assert.match(markup, /This stay/);
  assert.match(markup, /Efua Nyarko/);
  assert.match(markup, /Payments/);
  assert.match(markup, /Requests/);
  assert.match(markup, /privacy-section-toggle/);
  assert.match(markup, /aria-expanded="true"/);
  assert.match(markup, /aria-expanded="false"/);
  assert.match(markup, /privacy-accordion-panel--open/);
  assert.match(markup, /privacy-accordion-panel--collapsed/);
  assert.match(markup, /privacy-accordion-panel__inner/);
  assert.match(markup, /Act 843/);
});

test('renders What we do not collect subview', () => {
  const markup = renderToStaticMarkup(
    <PrivacyTab initialSubView="What we do not collect" />,
  );

  assert.match(markup, /These cannot be saved in this system/);
  assert.match(markup, /Inside the room/);
  assert.match(markup, /Sound or video/);
  assert.match(markup, /What guests watch or browse/);
  assert.match(markup, /Outside the hotel/);
  assert.match(markup, /Scores/);
  assert.match(markup, /A guest score/);
  assert.match(markup, /privacy-section-toggle/);
  assert.match(markup, /privacy-accordion-panel--open/);
  assert.match(markup, /aria-expanded="true"/);
});

test('renders Messages subview with request form and templates', () => {
  const markup = renderToStaticMarkup(
    <PrivacyTab initialSubView="Messages" />,
  );

  assert.match(markup, /Send a message/);
  assert.match(markup, /Send to/);
  assert.match(markup, /Booking confirmation/);
  assert.match(markup, /Payment receipt/);
  assert.match(markup, /Check-out reminder/);
  assert.match(markup, /A manager checks it first/);
  assert.match(markup, /Send/);
  assert.match(markup, /Sent from here/);
  assert.match(markup, /Nothing sent yet\./);
});

test('renders Who looked audit log subview', () => {
  const markup = renderToStaticMarkup(
    <PrivacyTab initialSubView="Who looked" />,
  );

  assert.match(markup, /Who has opened this record/);
  assert.match(markup, /Bright Owusu/);
  assert.match(markup, /Guest’s bill/);
  assert.match(markup, /Frederick Agyare/);
  assert.match(markup, /Refused/);
  assert.match(markup, /Viewed/);
});

test('renders Guest rights subview under Ghana Act 843', () => {
  const markup = renderToStaticMarkup(
    <PrivacyTab initialSubView="Guest rights" />,
  );

  assert.match(markup, /Get a copy/);
  assert.match(markup, /Request a correction/);
  assert.match(markup, /Ask why/);
  assert.match(markup, /Ask us to delete/);
  assert.match(markup, /Decisions about a guest/);
  assert.match(markup, /Where these rights come from/);
  assert.match(markup, /dataprotection\.org\.gh/);
  assert.match(markup, /privacy-section-toggle/);
  assert.match(markup, /privacy-accordion-panel--open/);
  assert.match(markup, /privacy-accordion-panel--collapsed/);
});
