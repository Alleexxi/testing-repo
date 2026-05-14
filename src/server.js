const express = require('express');
const taskRoutes = require('./routes/tasks');
const notesRoutes = require('./routes/notes');
const requestLogger = require('./middleware/requestLogger');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(requestLogger);

app.get('/', (req, res) => {
  res.json({
    name: 'express-practice-app',
    version: '0.1.0',
    docs: '/README.md'
  });
});

app.get('/health', (req, res) => {
  res.json({ ok: true, uptime: process.uptime() });
});

app.use('/api/tasks', taskRoutes);
app.use('/api/notes', notesRoutes);

// TODO: add centralized error handling middleware
app.use((req, res) => {
  res.status(404).json({ error: 'Not found', path: req.path });
});

app.listen(port, () => {
  console.log(`server listening on ${port}`);
});
