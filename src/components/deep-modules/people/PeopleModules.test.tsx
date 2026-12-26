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
    // Only the Timeline / List switch uses pills.
    if (Component !== RecruitmentModule) assert.doesNotMatch(markup, /rounded-full/);
  }
});

test('uses plain sections, never cards', () => {
  for (const [Component] of modules) {
    const markup = renderToStaticMarkup(createElement(Component));
    assert.doesNotMatch(markup, /deep-module-card|beacon-(primary|nested)-card/);
  }
});

test('shows the hotel’s guests', () => {
  const people = renderToStaticMarkup(createElement(CoreHrPeopleModule));
  const recruitment = renderToStaticMarkup(createElement(RecruitmentModule));
  const onboarding = renderToStaticMarkup(createElement(OnboardingAdminModule));
  assert.match(people, /Efua Nyarko/);
  assert.match(recruitment, /Room 202: Maame Serwaa, 30 Dec to 1 Jan, pending/);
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
