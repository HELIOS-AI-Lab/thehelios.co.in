// Run: node --test tests/form-guard.test.mjs   (Node 22.18+ reads the .ts file directly)
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fillTimeError, overLimit } from '../src/lib/form-guard.ts';

test('fill time: missing, too fast, normal', () => {
  assert.match(fillTimeError(undefined), /reload/);
  assert.match(fillTimeError('9999'), /reload/);
  assert.match(fillTimeError(400), /wait/);
  assert.match(fillTimeError(NaN), /wait/);
  assert.equal(fillTimeError(3000), null);
});

test('limit: per key, and a new hour starts again', () => {
  const hits = [1, 2, 3, 4].map(() => overLimit('to:a@example.com', 3, 1000));
  assert.deepEqual(hits, [false, false, false, true]);
  assert.equal(overLimit('to:b@example.com', 3, 1000), false);
  assert.equal(overLimit('to:a@example.com', 3, 1000 + 60 * 60 * 1000), false);
});
