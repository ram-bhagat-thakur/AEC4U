const mongoose = require('mongoose');

const noticeSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, trim: true, lowercase: true, unique: true, sparse: true },
    content: { type: String, required: true, trim: true },
    summary: { type: String, trim: true },
    category: {
      type: String,
      enum: ['Exams', 'Admissions', 'Visas', 'General'],
      default: 'General',
    },
    targetExam: { type: String, trim: true },
    targetCollege: { type: String, trim: true },
    tags: [{ type: String, trim: true }],
    isPublished: { type: Boolean, default: true },
    publishedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Notice', noticeSchema);
