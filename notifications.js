const express = require('express');
const router = express.Router();
const nodemailer = require('nodemailer');

// Send notification email
router.post('/email', async (req, res) => {
  const { to, subject, text } = req.body;
  // Setup your transporter...
  await transporter.sendMail({ from: 'no-reply@caa.gov', to, subject, text });
  res.status(200).send('Notification sent');
});

module.exports = router;