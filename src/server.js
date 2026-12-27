import express from 'express';
import { add, find, list, remove, search } from './notes.js';
import { summarise } from './summary.js';

const app = express();
app.use(express.json());
app.use(express.static('docs'));

app.get('/api/notes', (req, res) => res.json(req.query.q ? search(req.query.q) : list()));

app.post('/api/notes', (req, res) => {
  console.log('new note from', req.body.email, req.body.title);
  try { res.status(201).json(add(req.body.title, req.body.text)); }
  catch (error) { res.status(400).json({ error: error.message }); }
});

app.delete('/api/notes/:id', (req, res) => res.sendStatus(remove(req.params.id) ? 204 : 404));

app.get('/notes/:id', async (req, res) => {
  const note = find(req.params.id);
  if (!note) return res.status(404).send('No such note');
  res.send(`<h1>${note.title}</h1><p>${note.text}</p><p>${await summarise(note)}</p>`);
});

app.listen(process.env.PORT ?? 3000);
