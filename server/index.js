const path = require('path');
const express = require('express');
const dotenv = require('dotenv');
const filevault = require('./filevault');
const apiRouter = require('./api');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use('/photos', express.static(path.join(__dirname, '..', 'photos')));
app.use(express.static(path.join(__dirname, '..', 'public')));
app.use('/api', apiRouter);

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

filevault.startWatch();

app.listen(PORT, () => {
  console.log(`NEON ARCHIVE server listening on http://localhost:${PORT}`);
});
