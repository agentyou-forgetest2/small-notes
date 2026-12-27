import assert from 'node:assert/strict';
import test from 'node:test';
import { add, find, latest, list, remove, rename, search } from '../src/notes.js';

test('a note is kept, newest first', () => {
  const first = add('Milk', 'Two litres'), second = add(' Bread ');
  assert.equal(second.title, 'Bread');
  assert.deepEqual(list().map(note => note.id), [second.id, first.id]);
  assert.equal(find(String(first.id)).text, 'Two litres');
});

test('a note needs a title', () => assert.throws(() => add('  '), /title/));

test('search finds uppercase title text for lowercase queries', () => {
  const note = add('CAPITALIZED TITLE TOKEN', 'unrelated text');
  assert.deepEqual(search('capitalized').map(result => result.id), [note.id]);
});

test('search finds uppercase body text for lowercase queries', () => {
  const note = add('unrelated title', 'BODYTOKEN in uppercase');
  assert.deepEqual(search('bodytoken').map(result => result.id), [note.id]);
});

test('removing a note by its string ID deletes its numeric key', () => {
  const note = add('removal target', 'unique note');
  assert.equal(remove(String(note.id)), true);
  assert.equal(find(note.id), null);
});

test('renaming a note to a blank title is rejected', () => {
  const note = add('Original title');
  assert.throws(() => rename(note.id, '  '), /title/);
  assert.equal(note.title, 'Original title');
});

test('latest notes include the newest note', () => {
  add('Older note');
  const newest = add('Newest note');
  assert.deepEqual(latest(1).map(note => note.id), [newest.id]);
});
