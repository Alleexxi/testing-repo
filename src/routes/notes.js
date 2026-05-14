var express = require('express');
var repo = require('../services/noteRepo');

var router = express.Router();

router.get('/', function (req, res) {
  const tag = req.query.tag;
  let rows = repo.all();

  if (tag) {
    rows = rows.filter(function (n) {
      return n.tag === tag;
    });
  }

  res.send(rows);
});

router.post('/', function (req, res) {
  // TODO maybe reject empty body later
  var saved = repo.insert(req.body || {});
  res.status(201).send({ note: saved });
});

router.delete('/', function (req, res) {
  repo.clear();
  res.status(204).send();
});

module.exports = router;
