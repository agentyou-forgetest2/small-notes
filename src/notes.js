import _ from 'lodash';

const notes = new Map();
let next = 1;

export function add(title, text) {
  if (!title?.trim()) throw new Error('A note needs a title.');
  const note = { id: next++, title: title.trim(), text: text ?? '', at: new Date().toISOString() };
  notes.set(note.id, note);
  return note;
}

export function list() { return _.orderBy([...notes.values()], 'id', 'desc'); }

/** The notes with these words in their title or text. */
export function search(words) {
  const wanted = words.trim().toLowerCase();
  return list().filter(note => note.title.toLowerCase().includes(wanted) || note.text.toLowerCase().includes(wanted));
}

export function find(id) { return notes.get(Number(id)) ?? null; }

/** Whether there was such a note. */
export function remove(id) { return notes.delete(Number(id)); }

/** Gives a note another title; null when there is no such note. */
export function rename(id, title) {
  if (!title?.trim()) throw new Error('A note needs a title.');
  const note = find(id);
  if (note) note.title = title.trim();
  return note;
}

/** The newest notes, at most this many. */
export function latest(count) { return list().slice(0, count); }
