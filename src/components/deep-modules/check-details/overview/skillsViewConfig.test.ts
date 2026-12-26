import assert from 'node:assert/strict';
import test from 'node:test';
import { DEFAULT_SKILLS_VIEW, SKILLS_VIEWS } from './skillsViewConfig';

test('offers only Chart and Line with Line as the default', () => {
  assert.deepEqual(SKILLS_VIEWS, [
    { id: 'chart', label: 'Chart' },
    { id: 'line', label: 'Line' },
  ]);
  assert.equal(DEFAULT_SKILLS_VIEW, 'line');
});
