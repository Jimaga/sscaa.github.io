const express = require('express');
const router = express.Router();
const Examination = require('../models/Examination');

router.post('/', async (req, res) => {
  const exam = new Examination(req.body);
  await exam.save();
  res.status(201).json(exam);
});

// Get all exams
router.get('/', async (req, res) => {
  const exams = await Examination.find();
  res.json(exams);
});

module.exports = router;