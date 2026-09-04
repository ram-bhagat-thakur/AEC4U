const express = require('express');
const Notice = require('../models/Notice');
const requireAdmin = require('../middleware/auth');

const router = express.Router();

router.get('/', async (_req, res) => {
  const notices = await Notice.find({ isPublished: true }).sort({ publishedAt: -1, createdAt: -1 });
  return res.json(notices);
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

router.delete('/:id', requireAdmin, async (req, res) => {
  const notice = await Notice.findByIdAndDelete(req.params.id);
  if (!notice) return res.status(404).json({ message: 'Notice not found' });
  return res.status(204).send();
});

module.exports = router;
