let notes = [
  { id: 'n1', body: 'remember to improve validation', tag: 'todo' }
];

exports.all = function all() {
  return notes.slice();
};

exports.insert = function insert(note) {
  const record = {
    id: `n${notes.length + 1}`,
    body: note.body || '',
    tag: note.tag || 'general'
  };

  notes.push(record);
  return record;
};

exports.clear = function clear() {
  notes = [];
};
