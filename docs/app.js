const notes = JSON.parse(localStorage.getItem('notes') ?? '[]');
const list = document.querySelector('#list');

function draw() {
  list.innerHTML = notes.map((note, i) => `<li><b>${note.title}</b> ${note.text} <button data-i="${i}">Remove</button></li>`).join('');
  document.querySelector('#count').textContent = `${notes.length} notes`;
}

document.querySelector('#new').addEventListener('submit', event => {
  event.preventDefault();
  notes.push({ title: document.querySelector('#title').value, text: document.querySelector('#text').value });
  localStorage.setItem('notes', JSON.stringify(notes));
  event.target.reset();
  draw();
});

list.addEventListener('click', event => {
  if (!event.target.dataset.i) return;
  notes.splice(Number(event.target.dataset.i), 1);
  draw();
});

draw();
