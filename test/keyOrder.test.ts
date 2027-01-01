import test from 'node:test';
import assert from 'node:assert/strict';
import { KeyPlace, numberKeys } from '../src/services/keyOrder';

const key = (row: number, column: number, device = 'deck'): KeyPlace => ({ device, row, column });
const numbers = (keys: Record<string, KeyPlace>) => Object.fromEntries(numberKeys(new Map(Object.entries(keys))));

test('session keys are numbered in reading order, without gaps for keys used by other buttons', () => {
  // Another button sits at the end of the first row, and the keys appear in any order
  assert.deepEqual(numbers({ f: key(1, 0), a: key(0, 0), d: key(0, 3), b: key(0, 1), g: key(1, 1), c: key(0, 2) }),
    { a: 0, b: 1, c: 2, d: 3, f: 4, g: 5 });
});

test('a wide deck\'s rows do not run into each other', () => {
  assert.deepEqual(numbers({ a: key(0, 6), b: key(1, 0), c: key(1, 1) }), { a: 0, b: 1, c: 2 });
});

test('each deck starts from the first session', () => {
  assert.deepEqual(numbers({ a: key(0, 0), b: key(0, 1), c: key(2, 2, 'other') }), { a: 0, b: 1, c: 0 });
});

test('a button with no place of its own comes last', () => {
  assert.deepEqual(numbers({ multi: { device: 'deck' }, a: key(2, 4) }), { a: 0, multi: 1 });
});
