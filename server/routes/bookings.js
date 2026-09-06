const express = require('express');
const Lead = require('../models/Lead');
const requireAdmin = require('../middleware/auth');

const router = express.Router();

router.post('/', async (req, res) => {
  const lead = await Lead.create(req.body);
  return res.status(201).json(lead);
});

router.get('/', requireAdmin, async (req, res) => {
  const filter = {};
  if (req.query.state) filter.state = req.query.state;
  if (req.query.course) filter.courseInterest = req.query.course;
  if (req.query.status) filter.status = req.query.status;

  const leads = await Lead.find(filter).sort({ createdAt: -1 });
  return res.json(leads);
});

router.patch('/:id', requireAdmin, async (req, res) => {
  const updates = {};
  if (req.body.status !== undefined) updates.status = req.body.status;
  if (req.body.internalNotes !== undefined) updates.internalNotes = req.body.internalNotes;

  if (!Object.keys(updates).length) {
    return res.status(400).json({ message: 'Only status or internalNotes can be updated' });
  }

  const lead = await Lead.findByIdAndUpdate(req.params.id, updates, {
    new: true,
    runValidators: true,
  });

  if (!lead) return res.status(404).json({ message: 'Lead not found' });
  return res.json(lead);
});

router.delete('/:id', requireAdmin, async (req, res) => {
  const lead = await Lead.findByIdAndDelete(req.params.id);
  if (!lead) return res.status(404).json({ message: 'Lead not found' });
  return res.status(204).send();
});

module.exports = router;
