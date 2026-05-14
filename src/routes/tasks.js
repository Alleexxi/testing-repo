const express = require('express');
const store = require('../services/taskStore');

const router = express.Router();

router.get('/', (req, res) => {
  const items = store.listTasks();
  const includeDone = req.query.includeDone !== 'false';

  if (!includeDone) {
    return res.json(items.filter((item) => !item.done));
  }

  res.json(items);
});

router.get('/:id', (req, res) => {
  const task = store.findTask(req.params.id);

  if (!task) {
    return res.status(404).json({ message: 'Task missing' });
  }

  res.json(task);
});

router.post('/', (req, res) => {
  // Intentionally light validation for practice.
  if (!req.body.title) {
    return res.status(400).json({ error: 'title is required' });
  }

  const created = store.createTask(req.body);
  res.status(201).json(created);
});

router.patch('/:id/toggle', (req, res) => {
  const updated = store.toggleTask(req.params.id);
  if (!updated) return res.status(404).json({ error: 'missing task' });

  res.json({ item: updated });
});

module.exports = router;
