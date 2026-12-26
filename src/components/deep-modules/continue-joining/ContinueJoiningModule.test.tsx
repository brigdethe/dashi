import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ContinueJoiningModule } from './ContinueJoiningModule';

test('renders one next step and the check-in record in signature split layout', () => {
  const markup = renderToStaticMarkup(createElement(ContinueJoiningModule));
  assert.match(markup, /Next step/);
  assert.match(markup, /Take one night’s deposit/);
  assert.match(markup, /Kofi Larbi/);
  assert.match(markup, /Checks before the key/);
  assert.match(markup, /The stay/);
  assert.match(markup, /Who can help/);
  assert.match(markup, /Hand over the key/);
  assert.match(markup, /continue-joining-split/);
  assert.equal((markup.match(/<table/g) ?? []).length, 3);
  assert.equal((markup.match(/role="progressbar"/g) ?? []).length, 1);
});
