const express = require('express');
const Review = require('../models/Review');
const requireAdmin = require('../middleware/auth');

const router = express.Router();

router.post('/', async (req, res) => {
  const review = await Review.create({ ...req.body, isApproved: false });
  return res.status(201).json({
    message: 'Review submitted and pending verification',
    review,
  });
});

router.get('/approved', async (_req, res) => {
  const reviews = await Review.find({ isApproved: true }).sort({ createdAt: -1 });
  return res.json(reviews);
});

router.get('/all', requireAdmin, async (_req, res) => {
  const reviews = await Review.find().sort({ createdAt: -1 });
  return res.json(reviews);
});

router.patch('/:id/approve', requireAdmin, async (req, res) => {
  const review = await Review.findByIdAndUpdate(
    req.params.id,
    { isApproved: req.body.isApproved !== false },
    { new: true, runValidators: true }
  );

  if (!review) return res.status(404).json({ message: 'Review not found' });
  return res.json(review);
});

router.delete('/:id', requireAdmin, async (req, res) => {
  const review = await Review.findByIdAndDelete(req.params.id);
  if (!review) return res.status(404).json({ message: 'Review not found' });
  return res.status(204).send();
});

module.exports = router;
