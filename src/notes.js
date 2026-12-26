import _ from 'lodash';

const notes = new Map();
let next = 1;

export function add(title, text) {
  const trimmedTitle = typeof title === 'string' ? title.trim() : '';
  if (!trimmedTitle) throw new Error('A note needs a title.');
  const note = { id: next++, title: trimmedTitle, text: text ?? '', at: new Date().toISOString() };
  notes.set(note.id, note);
  return note;
}

export function list() { return _.orderBy([...notes.values()], 'id', 'desc'); }

export function find(id) { return notes.get(Number(id)) ?? null; }
