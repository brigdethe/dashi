import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  CoreHrPeopleModule,
  LearningDevelopmentModule,
  OnboardingAdminModule,
  PerformanceManagementModule,
  RecruitmentModule,
} from './PeopleModules';
import { LEARNING_ADMIN_DATA, PERFORMANCE_ADMIN_DATA, RECRUITMENT_DATA } from './peopleModuleData';

const modules = [
  [CoreHrPeopleModule, 'Guest list'],
  [RecruitmentModule, 'Room types'],
  [OnboardingAdminModule, 'Arrivals today'],
  [PerformanceManagementModule, 'Who still owes'],
  [LearningDevelopmentModule, 'Rooms by type'],
] as const;

test('renders each Stays module with its records', () => {
  for (const [Component, heading] of modules) {
    const markup = renderToStaticMarkup(createElement(Component));
    assert.match(markup, new RegExp(heading));
    assert.match(markup, /<table/);
    assert.doesNotMatch(markup, /rounded-full/);
  }
});

test('keeps Stays tables outside cards', () => {
  for (const [Component] of modules) {
    const markup = renderToStaticMarkup(createElement(Component));
    const cards = markup.match(/<section[^>]*deep-module-card[\s\S]*?<\/section>/g) ?? [];
    for (const card of cards) assert.doesNotMatch(card, /<table/);
  }
});

test('shows the hotel’s guests', () => {
  const people = renderToStaticMarkup(createElement(CoreHrPeopleModule));
  const recruitment = renderToStaticMarkup(createElement(RecruitmentModule));
  const onboarding = renderToStaticMarkup(createElement(OnboardingAdminModule));
  assert.match(people, /Efua Nyarko/);
  assert.match(recruitment, /Maame Serwaa/);
  assert.match(onboarding, /Kofi Larbi/);
});

test('keeps the hotel numbers in step with each other', () => {
  const owed = PERFORMANCE_ADMIN_DATA.stays.reduce((sum, stay) => sum + Number(stay.owes.replace(/[^\d.]/g, '')), 0);
  assert.equal(owed, Number(PERFORMANCE_ADMIN_DATA.total.replace(/[^\d.]/g, '')));

  const { bookings, stages, totalBookings } = RECRUITMENT_DATA;
  assert.equal(bookings.length, totalBookings);
  assert.equal(bookings.filter((item) => item.stage === 'Pending').length, stages.pending);
  assert.equal(bookings.filter((item) => item.stage === 'Confirmed').length, stages.confirmed);
  assert.equal(bookings.filter((item) => item.stage === 'Checked in').length, stages.checkedIn);

  const { rooms, types, occupancy } = LEARNING_ADMIN_DATA;
  const occupied = rooms.filter((room) => room.state === 'Occupied').length;
  assert.equal(types.reduce((sum, type) => sum + type.available + type.occupied + type.notReady, 0), rooms.length);
  assert.equal(types.reduce((sum, type) => sum + type.occupied, 0), occupied);
  assert.equal(Math.round((occupied / rooms.length) * 100), occupancy);
});
