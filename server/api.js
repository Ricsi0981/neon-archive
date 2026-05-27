const express = require('express');
const router = express.Router();
const filevault = require('./filevault');

router.get('/photos', (req, res) => {
  res.json({ photos: filevault.getMedia() });
});

// Feedback feature is now preserved in demo/feedback system and disabled in the main app.

module.exports = router;
