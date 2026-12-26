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
  [ExitModule, 'Next to leave'],
  [CareerOpportunitiesModule, 'Free tonight'],
  [CareerSuccessionModule, 'Items found'],
  [LearningGrowthModule, 'Being cleaned now'],
  [AssetsAccessModule, 'Repairs'],
  [HelpRequestsModule, 'Guest requests'],
  [PerformanceModule, 'Do this first'],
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
  assert.match(markup, /Next to clean/);
});

test('never nests a table inside a card', () => {
  for (const [Component] of modules) {
    const markup = renderToStaticMarkup(createElement(Component));
    const cards = markup.match(/<section[^>]*deep-module-card[\s\S]*?<\/section>/g) ?? [];
    for (const card of cards) assert.doesNotMatch(card, /<table/);
  }
});
