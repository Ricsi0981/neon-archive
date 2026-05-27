const express = require('express');
const router = express.Router();
const feedbackStore = require('./feedbackStore');

router.post('/feedback/send-code', (req, res) => {
  const { email } = req.body;
  if (!email) {
    return res.status(400).json({ error: 'Email address is required.' });
  }

  const code = feedbackStore.generateCode(email);
  res.json({ status: 'code_sent', message: 'Verification code simulated.', email, code });
});

router.post('/feedback/verify', (req, res) => {
  const { email, code, name, message } = req.body;
  if (!email || !code || !name || !message) {
    return res.status(400).json({ error: 'Email, code, name, and message are required.' });
  }

  const verified = feedbackStore.verifyCode(email, code);
  if (!verified) {
    return res.status(400).json({ error: 'Verification code is invalid or expired.' });
  }

  const entry = feedbackStore.saveFeedback({
    email,
    name,
    message,
    timestamp: new Date().toISOString(),
    ip: req.ip,
    userAgent: req.get('User-Agent')
  });

  res.json({ status: 'verified', message: 'Feedback submitted successfully.', entry });
});

module.exports = router;
