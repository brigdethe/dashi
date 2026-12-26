import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BenefitsModule } from './benefits/BenefitsModule';
import { ExitModule } from './exit/ExitModule';
import {
  AssetsAccessModule,
  CareerOpportunitiesModule,
  CareerSuccessionModule,
  CompanyHubModule,
  HelpRequestsModule,
  LearningGrowthModule,
  PerformanceModule,
} from './SelfServiceModules';

const modules = [
  [BenefitsModule, 'All stock'],
  [ExitModule, 'Room check for Akua Agyeman'],
  [CareerOpportunitiesModule, 'Free tonight'],
  [CareerSuccessionModule, 'Items found'],
  [LearningGrowthModule, 'Cleaning room 303 now'],
  [AssetsAccessModule, 'Repairs'],
  [HelpRequestsModule, 'Guest requests'],
  [PerformanceModule, 'All tasks'],
  [CompanyHubModule, 'Hotel details'],
] as const;

test('renders every stay and service module with semantic records', () => {
  for (const [Component, expected] of modules) {
    const markup = renderToStaticMarkup(createElement(Component));
    assert.match(markup, new RegExp(expected));
    assert.doesNotMatch(markup, /rounded-full/);
  }
});

test('keeps recurring records in unframed tables', () => {
  const markup = renderToStaticMarkup(createElement(LearningGrowthModule));
  assert.equal((markup.match(/<table/g) ?? []).length, 2);
  assert.match(markup, /Change bed linen/);
  assert.match(markup, /Rooms to clean/);
});

test('uses plain sections, never cards', () => {
  for (const [Component] of modules) {
    const markup = renderToStaticMarkup(createElement(Component));
    assert.doesNotMatch(markup, /deep-module-card|beacon-(primary|nested)-card/);
  }
});
