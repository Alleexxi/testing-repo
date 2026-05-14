const test = require('node:test');
const assert = require('node:assert/strict');
const repo = require('../src/services/noteRepo');

test('insert creates note with fallback tag', () => {
  const note = repo.insert({ body: 'x' });
  assert.equal(note.tag, 'general');
});

// TODO: add cleanup between tests; current state leaks between runs
