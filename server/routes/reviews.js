const express = require('express');
const Review = require('../models/Review');
const requireAdmin = require('../middleware/auth');

const router = express.Router();

function parsePagination(query) {
  const page = Math.max(Number.parseInt(query.page, 10) || 1, 1);
  const limit = Math.min(Math.max(Number.parseInt(query.limit, 10) || 9, 1), 100);
  return { page, limit, skip: (page - 1) * limit };
}

router.post('/', async (req, res) => {
  const review = await Review.create({ ...req.body, isApproved: false });
  return res.status(201).json({
    message: 'Review submitted and pending verification',
    review,
  });
});

router.get('/approved', async (req, res) => {
  const { page, limit, skip } = parsePagination(req.query);
  const filter = { isApproved: true };
  const minimumRating = Number(req.query.minRating || req.query.rating);
  if (Number.isFinite(minimumRating) && minimumRating >= 1 && minimumRating <= 5) {
    filter.rating = { $gte: minimumRating };
  }

  const [reviews, totalReviews, ratingMetrics] = await Promise.all([
    Review.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Review.countDocuments(filter),
    Review.aggregate([
      { $match: filter },
      { $group: { _id: null, averageRating: { $avg: '$rating' }, ratingCounts: { $push: '$rating' } } },
    ]),
  ]);
  const metrics = ratingMetrics[0] || { averageRating: 0, ratingCounts: [] };
  const ratingCounts = [1, 2, 3, 4, 5].reduce((counts, rating) => {
    counts[rating] = metrics.ratingCounts.filter((value) => value === rating).length;
    return counts;
  }, {});

  return res.json({
    reviews,
    totalPages: Math.ceil(totalReviews / limit),
    currentPage: page,
    totalReviews,
    averageRating: Number(metrics.averageRating.toFixed(2)),
    ratingCounts,
  });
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
