import assert from 'node:assert/strict';
import test from 'node:test';
import {
  DEFAULT_RECORD_SECTION,
  getDeepModuleDescription,
  getDeepModuleEmptyMessage,
} from './deepModuleConfig';

const checkDetails = {
  id: 'check-details',
  label: 'Guest record',
  note: 'See a guest’s stay, bill, and papers.',
};

test('opens Guest record on its implemented Overview section', () => {
  assert.equal(DEFAULT_RECORD_SECTION, 'Overview');
  assert.equal(getDeepModuleEmptyMessage(checkDetails, 'Overview'), null);
});

test('uses module-specific copy and honest placeholders for unfinished sections', () => {
  assert.equal(
    getDeepModuleDescription(checkDetails),
    'See a guest’s stay, bill, and papers.',
  );
  assert.equal(
    getDeepModuleEmptyMessage(checkDetails, 'Documents'),
    'Documents has not been designed for this frontend preview yet.',
  );
  assert.equal(
    getDeepModuleEmptyMessage({ id: 'new-reservation', label: 'New reservation' }),
    'New reservation has not been designed for this frontend preview yet.',
  );
});
