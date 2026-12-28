import assert from 'node:assert/strict';
import test from 'node:test';
import {
  formatDisplayDate,
  getRelativeDueLabel,
  isTaskOverdue,
  isValidCalendarDate,
} from '../src/utils/dateUtils.js';
import { handleDialogTab } from '../src/utils/dialogFocus.js';

test('calendar dates keep their day and reject impossible leap dates', () => {
  assert.equal(formatDisplayDate('2024-02-29T00:00:00.000Z'), 'Feb 29, 2024');
  assert.equal(isValidCalendarDate('2024-02-29'), true);
  assert.equal(isValidCalendarDate('2025-02-29'), false);
});

test('completed tasks do not show overdue or relative due labels', () => {
  assert.equal(isTaskOverdue('2000-01-01', 'completed'), false);
  assert.equal(getRelativeDueLabel('2000-01-01', 'completed'), null);
  assert.equal(isTaskOverdue('2000-01-01', 'todo'), true);
});

test('Tab and Shift+Tab wrap at the edges of a dialog', () => {
  let focused;
  const first = { focus: () => { focused = first; } };
  const last = { focus: () => { focused = last; } };
  const event = {
    key: 'Tab',
    currentTarget: { querySelectorAll: () => [first, last] },
    preventDefault: () => { focused = null; },
  };

  handleDialogTab({ ...event, target: last });
  assert.equal(focused, first);
  handleDialogTab({ ...event, target: first, shiftKey: true });
  assert.equal(focused, last);
});

test('Tab within a dialog leaves normal navigation to the browser', () => {
  const first = {};
  handleDialogTab({
    key: 'Tab',
    target: first,
    currentTarget: { querySelectorAll: () => [first, {}] },
    preventDefault: () => assert.fail('Tab should move to the next control'),
  });
});
