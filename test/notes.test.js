import assert from 'node:assert/strict';
import test from 'node:test';
import { add, find, list } from '../src/notes.js';

test('a note is kept, newest first', () => {
  const first = add('Milk', 'Two litres'), second = add(' Bread ');
  assert.equal(second.title, 'Bread');
  assert.deepEqual(list().map(note => note.id), [second.id, first.id]);
  assert.equal(find(String(first.id)).text, 'Two litres');
});

test('a note needs a title', () => assert.throws(() => add('  '), /title/));

test('a note title must be a string', () =>
  assert.throws(() => add({}, 'body'), { message: 'A note needs a title.' }));
