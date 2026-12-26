import assert from 'node:assert/strict';
import test from 'node:test';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  DocumentsSection,
  HoursLoggedSection,
} from './HoursDocumentsSections';
import { CheckDetailsOverview } from './CheckDetailsOverview';
import {
  AttendanceSection,
  MissingInformationSection,
} from './CompletionAttendanceSections';
import { checkDetailsOverviewData } from './overviewData';
import { PerformanceOverviewSection } from './SkillsPerformanceSections';
import type {
  AttendanceMonth,
  EmployeeDocument,
  HoursPeriod,
} from './types';

const periods: HoursPeriod[] = [
  {
    id: 'this-stay',
    label: 'This stay',
    total: 1395,
    note: 'Room and minibar.',
    days: [{ label: 'Thu 24', amount: 450 }, { label: 'Fri 25', amount: 945 }],
  },
  {
    id: 'march',
    label: 'March',
    total: 380,
    note: 'Room only.',
    days: [{ label: 'Night 1', amount: 380 }],
  },
];

const documents: EmployeeDocument[] = [
  {
    id: 'contract',
    name: 'Employment contract',
    extension: 'pdf',
    summary: 'The terms this person is employed on.',
  },
];

test('renders the work cards without removed Open actions and exposes periods as a button group', () => {
  const performanceMarkup = renderToStaticMarkup(
    <PerformanceOverviewSection emptyState="No requests yet." />,
  );
  const hoursMarkup = renderToStaticMarkup(
    <HoursLoggedSection periods={periods} />,
  );

  assert.doesNotMatch(performanceMarkup, /Open performance/);
  assert.match(hoursMarkup, /role="group"/);
  assert.match(hoursMarkup, /aria-label="Which stay"/);
  assert.match(hoursMarkup, />This stay</);
  assert.match(hoursMarkup, />March</);
  assert.match(hoursMarkup, /1,395\.00/);
  assert.doesNotMatch(hoursMarkup, /<select/);
});

test('preserves document content and only shows the overflow action when reported', () => {
  const markup = renderToStaticMarkup(
    <DocumentsSection documents={documents} />,
  );
  const overflowMarkup = renderToStaticMarkup(
    <DocumentsSection documents={documents} overflowCount={2} />,
  );

  assert.match(markup, /Employment contract\.pdf/);
  assert.match(markup, /The terms this person is employed on\./);
  assert.match(markup, /aria-label="View Employment contract"/);
  assert.match(markup, /aria-label="Download Employment contract"/);
  assert.doesNotMatch(markup, /Open documents/);
  assert.doesNotMatch(markup, /2 more on file/);
  assert.match(overflowMarkup, /2 more on file/);
  assert.doesNotMatch(markup, /overview-card(?:\s|")/);
});

test('keeps the approved responsive card order and folds personal details into the profile', () => {
  const markup = renderToStaticMarkup(<CheckDetailsOverview />);
  const orderedHeadings = [
    'Guest profile',
    '>Documents<',
    'What is still missing',
    'Guest requests',
    'Charges by night',
    '>Room 301<',
    '>Bill<',
  ];

  const positions = orderedHeadings.map((heading) => markup.indexOf(heading));

  assert.ok(positions.every((position) => position >= 0));
  assert.deepEqual([...positions].sort((left, right) => left - right), positions);
  assert.equal((markup.match(/overview-grid--pair/g) ?? []).length, 1);
  assert.equal((markup.match(/overview-grid--attendance-payroll/g) ?? []).length, 1);
  assert.match(markup, /overview-profile-layout__primary/);
  assert.match(markup, /overview-profile-layout__secondary/);
  const orderedProfileRows = [
    'Arrived',
    'Leaves',
    'Nights',
    'Adults',
    'Email',
    'Phone',
    'Home city',
    'Date of birth',
    'Past stays',
    'Booked through',
  ];
  const profileRowPositions = orderedProfileRows.map((label) =>
    markup.indexOf(`>${label}</dt>`),
  );

  assert.ok(profileRowPositions.every((position) => position >= 0));
  assert.deepEqual(
    [...profileRowPositions].sort((left, right) => left - right),
    profileRowPositions,
  );
  assert.match(markup, /Room 302, Master/);
  assert.match(markup, /Room 202, Standard/);
  assert.doesNotMatch(markup, /lucide-graduation-cap/);
  assert.doesNotMatch(markup, /id="education"/);
  assert.doesNotMatch(markup, /Personal Info/);
  assert.doesNotMatch(markup, /Employee self-service/);
});

test('presents completion progress without a tinted surface and uses concise SaaS copy', () => {
  const markup = renderToStaticMarkup(
    <MissingInformationSection summary={checkDetailsOverviewData.completion} />,
  );

  assert.doesNotMatch(markup, /overview-surface/);
  assert.doesNotMatch(markup, /overview-card(?:\s|")/);
  assert.doesNotMatch(markup, /33%/);
  assert.doesNotMatch(markup, /recorded/);
  assert.match(markup, /7 of 13 details/);
  assert.match(
    markup,
    /Ask the guest for these when you can\./,
  );
});

test('renders an attendance-focused calendar with named weekdays and semantic status markers', () => {
  const attendance: AttendanceMonth = {
    label: 'August 2026',
    isoMonth: '2026-08',
    startsOn: 0,
    days: [
      { day: 1, status: 'present' },
      { day: 2, status: 'remote' },
      { day: 3, status: 'late' },
      { day: 4, status: 'leave' },
      { day: 5, status: 'none' },
    ],
    summaries: [
      { status: 'present', label: 'Present', count: 1 },
      { status: 'remote', label: 'Remote', count: 1 },
      { status: 'late', label: 'Late', count: 1 },
      { status: 'leave', label: 'On Leave', count: 1 },
    ],
  };
  const markup = renderToStaticMarkup(<AttendanceSection attendance={attendance} />);

  for (const weekday of ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']) {
    assert.match(markup, new RegExp(`>${weekday}<`));
  }
  for (const status of ['present', 'remote', 'late', 'leave', 'none']) {
    assert.match(markup, new RegExp(`data-attendance-status="${status}"`));
  }
  assert.match(markup, /aria-label="Previous month"/);
  assert.match(markup, /aria-label="Next month"/);
});

test('adds the bill and the nightly charges up to the same stay', () => {
  const amount = (text: string) => Number(text.replace(/,/g, ''));
  const { payroll, hoursPeriods } = checkDetailsOverviewData;
  const owed = payroll.lines.reduce((sum, line) => sum + amount(line.value), 0);
  assert.equal(owed, amount(payroll.stillOwes));

  for (const period of hoursPeriods) {
    assert.equal(period.days.reduce((sum, day) => sum + day.amount, 0), period.total);
  }
  const charged = payroll.lines.filter((line) => amount(line.value) > 0).reduce((sum, line) => sum + amount(line.value), 0);
  assert.equal(charged, hoursPeriods[0].total);
});
