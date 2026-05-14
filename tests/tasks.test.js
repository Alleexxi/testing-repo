const test = require('node:test');
const assert = require('node:assert/strict');
const store = require('../src/services/taskStore');

test('findTask returns existing task', () => {
  const task = store.findTask(1);
  assert.equal(task.title, 'Set up project');
});

test('createTask adds a task', () => {
  const created = store.createTask({ title: 'Add test' });
  assert.equal(created.title, 'Add test');
});
