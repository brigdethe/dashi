import assert from 'node:assert/strict';
import test from 'node:test';
import { renderToStaticMarkup } from 'react-dom/server';
import { checkDetailsOverviewData } from '../overview/overviewData';
import { MyDetailsQuickLook } from './MyDetailsQuickLook';
import { MyDetailsTab } from './MyDetailsTab';

test('renders the guest details in the scrollable record column', () => {
  const markup = renderToStaticMarkup(
    <MyDetailsTab recordTabs={<div>Record tabs</div>} />,
  );
  const orderedHeadings = [
    'id="my-details-personal-title"',
    'id="my-details-contact-title"',
    'id="my-details-address-title"',
    'id="my-details-emergency-title"',
    'id="my-details-statutory-title"',
    'id="my-details-bank-account-title"',
    'id="my-details-next-of-kin-title"',
    'id="my-details-dependants-title"',
    'id="my-details-quick-look-title"',
  ];
  const positions = orderedHeadings.map((heading) => markup.indexOf(heading));

  assert.ok(positions.every((position) => position >= 0));
  assert.deepEqual([...positions].sort((left, right) => left - right), positions);
  assert.match(markup, /my-details-tab__quick/);
  assert.match(markup, /my-details-tab__content/);
  assert.match(markup, /my-details-tab__tabs/);
  assert.match(markup, /Check changes against the guest’s ID before saving them/);
  assert.doesNotMatch(markup, /Who you are, as your employer records it/);
  assert.doesNotMatch(markup, /Change anything here and it is marked You told us/);
  assert.doesNotMatch(markup, /Only the last four digits are shown here/);
  assert.doesNotMatch(markup, /Who should receive a death benefit/);
  assert.doesNotMatch(markup, /People you support/);
  assert.doesNotMatch(markup, /overview-card my-details-quick-look/);
  assert.doesNotMatch(markup, /my-details-badge/);
  assert.doesNotMatch(markup, /0 bank accounts/);
  assert.doesNotMatch(markup, /Document seen/);
});

test('keeps quick look focused on what is missing, not the stay', () => {
  const markup = renderToStaticMarkup(
    <MyDetailsQuickLook
      employee={checkDetailsOverviewData.employee}
      data={checkDetailsOverviewData.myDetails}
    />,
  );

  assert.match(markup, /Email/);
  assert.match(markup, /Full name/);
  assert.match(markup, /Date of birth/);
  assert.match(markup, /Nationality/);
  assert.match(markup, /14 May 1990/);
  assert.match(markup, /Ghanaian/);
  assert.match(markup, /Region/);
  assert.match(markup, /Missing/);
  assert.match(markup, /my-details-quick-look-missing-title/);
  assert.doesNotMatch(markup, /my-details-field__state/);
  assert.doesNotMatch(markup, /Arrived/);
  assert.doesNotMatch(markup, /Leaves/);
  assert.doesNotMatch(markup, /Nights/);
  assert.doesNotMatch(markup, /Booked through/);
});
