const express = require('express');
const Notice = require('../models/Notice');
const requireAdmin = require('../middleware/auth');

const router = express.Router();

function parsePagination(query) {
  const page = Math.max(Number.parseInt(query.page, 10) || 1, 1);
  const limit = Math.min(Math.max(Number.parseInt(query.limit, 10) || 9, 1), 100);
  return { page, limit, skip: (page - 1) * limit };
}

router.get('/', async (req, res) => {
  const { page, limit, skip } = parsePagination(req.query);
  const filter = { isPublished: true };
  const categories = ['Exams', 'Admissions', 'Visas', 'General'];
  if (req.query.category) {
    if (!categories.includes(req.query.category)) return res.status(400).json({ message: 'Invalid notice category' });
    filter.category = req.query.category;
  }

  const [notices, totalNotices] = await Promise.all([
    Notice.find(filter).sort({ publishedAt: -1, createdAt: -1 }).skip(skip).limit(limit),
    Notice.countDocuments(filter),
  ]);

  return res.json({ notices, totalPages: Math.ceil(totalNotices / limit), currentPage: page, totalNotices });
});

router.get('/:id', async (req, res) => {
  const notice = await Notice.findOne({ _id: req.params.id, isPublished: true });
  if (!notice) return res.status(404).json({ message: 'Notice not found' });
  return res.json(notice);
});

router.post('/', requireAdmin, async (req, res) => {
  const notice = await Notice.create(req.body);
  return res.status(201).json(notice);
});

router.put('/:id', requireAdmin, async (req, res) => {
  const notice = await Notice.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!notice) return res.status(404).json({ message: 'Notice not found' });
  return res.json(notice);
});

router.delete('/:id', requireAdmin, async (req, res) => {
  const notice = await Notice.findByIdAndDelete(req.params.id);
  if (!notice) return res.status(404).json({ message: 'Notice not found' });
  return res.status(204).send();
});

module.exports = router;
