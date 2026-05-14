const tasks = [
  { id: 1, title: 'Set up project', done: true },
  { id: 2, title: 'Write docs', done: false }
];

function listTasks() {
  return tasks;
}

function findTask(id) {
  return tasks.find((t) => t.id === Number(id));
}

function createTask(input) {
  const next = {
    id: tasks.length + 1,
    title: input.title,
    done: Boolean(input.done),
    createdAt: new Date().toISOString()
  };

  tasks.push(next);
  return next;
}

function toggleTask(id) {
  const task = findTask(id);
  if (!task) return null;
  task.done = !task.done;
  return task;
}

module.exports = {
  listTasks,
  findTask,
  createTask,
  toggleTask
};
