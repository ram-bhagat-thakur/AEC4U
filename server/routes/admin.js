const express = require('express');
const College = require('../models/College');
const Notice = require('../models/Notice');
const requireAdmin = require('../middleware/auth');

const router = express.Router();

router.get('/colleges', requireAdmin, async (_req, res) => {
  const colleges = await College.find().sort({ name: 1 });
  return res.json({ colleges });
});

router.get('/notices', requireAdmin, async (_req, res) => {
  const notices = await Notice.find().sort({ publishedAt: -1, createdAt: -1 });
  return res.json({ notices });
});

module.exports = router;