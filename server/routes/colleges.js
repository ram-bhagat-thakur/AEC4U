const express = require('express');
const College = require('../models/College');
const requireAdmin = require('../middleware/auth');

const router = express.Router();

function parsePagination(query) {
  const page = Math.max(Number.parseInt(query.page, 10) || 1, 1);
  const limit = Math.min(Math.max(Number.parseInt(query.limit, 10) || 9, 1), 100);
  return { page, limit, skip: (page - 1) * limit };
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

router.get('/', async (req, res) => {
  const filter = {};
  const { page, limit, skip } = parsePagination(req.query);
  const textFilters = ['country', 'state', 'course', 'intakeMonth'];
  const aliases = { intake: 'intakeMonth' };

  textFilters.forEach((field) => {
    const value = req.query[field] || req.query[Object.keys(aliases).find((key) => aliases[key] === field)];
    if (value && value.trim()) filter[field] = new RegExp(escapeRegex(value.trim()), 'i');
  });
  if (req.query.stream && req.query.stream.trim()) filter.stream = new RegExp(escapeRegex(req.query.stream.trim()), 'i');
  if (req.query.collegeType && req.query.collegeType.trim()) filter.collegeType = new RegExp(escapeRegex(req.query.collegeType.trim()), 'i');
  if (req.query.type && req.query.type.trim()) filter.collegeType = new RegExp(escapeRegex(req.query.type.trim()), 'i');
  if (req.query.preferenceTier && req.query.preferenceTier.trim()) filter.preferenceTier = req.query.preferenceTier.trim();

  if (req.query.search && req.query.search.trim()) {
    const search = new RegExp(escapeRegex(req.query.search.trim()), 'i');
    filter.$or = ['name', 'country', 'state', 'city', 'course', 'stream'].map((field) => ({ [field]: search }));
  }

  const minBudget = Number(req.query.minBudget);
  const maxBudget = Number(req.query.maxBudget || req.query.budget);
  if (Number.isFinite(minBudget) || Number.isFinite(maxBudget)) {
    filter.totalPackageCost = {};
    if (Number.isFinite(minBudget)) filter.totalPackageCost.$gte = minBudget;
    if (Number.isFinite(maxBudget)) filter.totalPackageCost.$lte = maxBudget;
  }

  const [colleges, totalColleges] = await Promise.all([
    College.find(filter).sort({ name: 1 }).skip(skip).limit(limit),
    College.countDocuments(filter),
  ]);

  return res.json({ colleges, totalPages: Math.ceil(totalColleges / limit), currentPage: page, totalColleges });
});

router.get('/:id', async (req, res) => {
  if (!require('mongoose').isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: 'Invalid college id' });
  }

  const college = await College.findById(req.params.id);
  if (!college) return res.status(404).json({ message: 'College not found' });
  return res.json(college);
});

router.post('/', requireAdmin, async (req, res) => {
  const college = await College.create(req.body);
  return res.status(201).json(college);
});

router.put('/:id', requireAdmin, async (req, res) => {
  const college = await College.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!college) return res.status(404).json({ message: 'College not found' });
  return res.json(college);
});

router.delete('/:id', requireAdmin, async (req, res) => {
  const college = await College.findByIdAndDelete(req.params.id);
  if (!college) return res.status(404).json({ message: 'College not found' });
  return res.status(204).send();
});

module.exports = router;
