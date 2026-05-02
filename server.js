// server.js
const express = require('express');
const app = express();
app.use(express.json());
app.use(require('cors')());

app.listen(3000, () => {
  console.log('Server running on port 3000');
});

let tasks = [
  { id:1, title:"Belajar JavaScript", done:false },
  { id:2, title:"Belajar Node.js", done:false }
];

app.get('/tasks', (req, res) => {
  // UBAH DI SINI, TAMBAH .reverse()
  res.json(tasks.reverse()); 
});

app.post('/tasks', (req, res) => {
  const newTask = {
    id: Date.now(),
    title: req.body.title,
    done: false // <-- TAMBAHIN INI JUGA BIAR DEFAULT NYA BELUM SELESAI
  };
  tasks.push(newTask);
  res.json(newTask);
});

app.delete('/tasks/:id', (req, res) => {
  tasks = tasks.filter(t => t.id != req.params.id);
  res.json({ message:'Deleted' });
});

app.put('/tasks/:id', (req, res) => {
  tasks = tasks.map(t => 
    t.id == req.params.id ? { ...t, done: !t.done } : t
  );
  res.json({ message:'Updated' });
});