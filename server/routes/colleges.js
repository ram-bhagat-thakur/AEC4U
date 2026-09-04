const express = require('express');
const College = require('../models/College');
const requireAdmin = require('../middleware/auth');

const router = express.Router();

router.get('/', async (req, res) => {
  const filter = {};
  if (req.query.country) filter.country = req.query.country;
  if (req.query.state) filter.state = req.query.state;
  if (req.query.course) filter.course = req.query.course;
  if (req.query.intake) filter.intakeMonth = req.query.intake;

  const budget = Number(req.query.budget);
  if (req.query.budget && Number.isFinite(budget)) {
    filter.totalPackageCost = { $lte: budget };
  }

  const colleges = await College.find(filter).sort({ name: 1 });
  return res.json(colleges);
});

router.post('/', requireAdmin, async (req, res) => {
  const college = await College.create(req.body);
  return res.status(201).json(college);
});

module.exports = router;
