import assert from 'node:assert/strict';
import test from 'node:test';
import { renderToStaticMarkup } from 'react-dom/server';
import { RequestsTab } from './RequestsTab';
import { INITIAL_REQUESTS } from './requestsData';

test('renders the Requests tab with 11:9 layout, summary cards, and signature header with empty default state', () => {
  const markup = renderToStaticMarkup(
    <RequestsTab recordTabs={<div>Record tabs</div>} />,
  );

  // Structural markers
  assert.match(markup, /requests-tab__aside/);
  assert.match(markup, /requests-tab__main/);
  assert.match(markup, /id="requests-status-summary-title"/);
  assert.match(markup, /id="requests-policy-notice-title"/);
  assert.match(markup, /id="requests-records-title"/);
  assert.match(markup, /Record tabs/);

  // Shortened subtitle
  assert.match(markup, /What this guest has asked for\./);

  // Empty state ("Nothing waiting")
  assert.match(markup, /Nothing waiting/);
  assert.match(markup, /New requests will show here\./);
  assert.doesNotMatch(markup, /request-row/);
});

test('renders request rows when entries are passed', () => {
  const sample = [
    {
      id: 'req-test-01',
      kind: 'assertion' as const,
      title: 'Extra pillow',
      value: 'one more pillow',
      reason: '',
      state: 'waiting' as const,
      outcomeDetail: 'Housekeeping will bring it.',
      withdrawable: true,
      createdAt: '2026-03-04T11:20:00Z',
      decidedAt: null,
    },
  ];

  const markup = renderToStaticMarkup(<RequestsTab initialRequests={sample} />);

  assert.match(markup, /Extra pillow/);
  assert.match(markup, /To do/);
  assert.match(markup, /Housekeeping will bring it\./);
  assert.match(markup, /Cancel this request/);
});
