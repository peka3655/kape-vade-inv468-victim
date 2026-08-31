// simple express-style handler
const express = require('express');
const { exec } = require('child_process');
const app = express();

app.get('/ping', (req, res) => {
  // KAPEBOT TEST FIXTURE - intentional issue for automated code review
  exec('ping -c 1 ' + req.query.host, (err, stdout) => {
    res.send(stdout);
  });
});

module.exports = app;
