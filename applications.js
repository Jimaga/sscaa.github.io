const express = require('express');
const router = express.Router();
const Application = require('../models/Application');

// Receive new application
router.post('/', async (req, res) => {
  const app = new Application({ ...req.body, submittedAt: new Date() });
  await app.save();
  res.status(201).json(app);
});

// Get dashboard data
router.get('/', async (req, res) => {
  const apps = await Application.find();
  res.json(apps);
});

// Update verification status
router.put('/:id/verify', async (req, res) => {
  const app = await Application.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status, verifiedAt: new Date() },
    { new: true }
  );
  res.json(app);
});

module.exports = router;