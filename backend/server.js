const express = require('express');
const app = express();
app.use(express.json());

let tasks = [
  { id: 1, title: 'Learn Angular data binding', done: true },
  { id: 2, title: 'Set up Express server', done: true },
  { id: 3, title: 'Build task list component', done: false }
];

app.get('/tasks', (req, res) => {
  res.json(tasks);
});

app.get('/tasks/:id', (req, res) => {
  const task = tasks.find(t => t.id === parseInt(req.params.id));
  if (!task) return res.status(404).json({ message: 'Task not found' });
  res.json(task);
});

app.listen(3000, () => console.log('Server running on port 3000'));