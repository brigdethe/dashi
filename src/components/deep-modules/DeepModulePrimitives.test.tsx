import assert from 'node:assert/strict';
import test from 'node:test';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  DeepModuleButton,
  DeepModuleSection,
  DeepModuleField,
  DeepModuleInput,
  DeepModuleLayout,
  DeepModulePane,
  DeepModuleRecordRow,
  DeepModuleTable,
} from './DeepModulePrimitives';

test('card and layout primitives preserve semantic regions and shared hooks', () => {
  const markup = renderToStaticMarkup(
    <DeepModuleLayout aria-label="Employee record">
      <DeepModulePane as="main" variant="primary">
        <DeepModuleSection id="identity" title="Identity" action={<span>Edit</span>}>
          Details
        </DeepModuleSection>
      </DeepModulePane>
      <DeepModulePane as="aside" variant="secondary">Summary</DeepModulePane>
    </DeepModuleLayout>,
  );

  assert.match(markup, /class="deep-module-layout"/);
  assert.match(markup, /<main class="deep-module-pane deep-module-pane--primary"/);
  assert.match(markup, /<aside class="deep-module-pane deep-module-pane--secondary"/);
  assert.match(markup, /aria-labelledby="identity-title"/);
  assert.match(markup, /<h2 id="identity-title"/);
});

test('table and record-row primitives keep native table and list semantics', () => {
  const markup = renderToStaticMarkup(
    <ul>
      <DeepModuleRecordRow>
        <DeepModuleTable aria-label="History">
          <tbody><tr><td>Changed</td></tr></tbody>
        </DeepModuleTable>
      </DeepModuleRecordRow>
    </ul>,
  );

  assert.match(markup, /<li class="deep-module-record-row"/);
  assert.match(markup, /<table class="deep-module-table" aria-label="History"/);
  assert.match(markup, /<tbody><tr><td>Changed<\/td><\/tr><\/tbody>/);

  const emptyMarkup = renderToStaticMarkup(
    <DeepModuleTable emptyState="No records" emptyColSpan={3} />,
  );
  assert.match(emptyMarkup, /<td class="deep-module-table__empty" colSpan="3">No records<\/td>/);
});

test('field and button primitives expose labels, errors, and disabled state', () => {
  const markup = renderToStaticMarkup(
    <>
      <DeepModuleField id="employee-name" label="Employee name" error="Required">
        <DeepModuleInput id="employee-name" disabled />
      </DeepModuleField>
      <DeepModuleButton variant="primary" disabled>Submit</DeepModuleButton>
    </>,
  );

  assert.match(markup, /<label[^>]*for="employee-name"/);
  assert.match(markup, /<p id="employee-name-error"[^>]*role="alert">Required<\/p>/);
  assert.match(markup, /<input[^>]*disabled=""/);
  assert.match(markup, /<button type="button"[^>]*disabled=""/);
});
