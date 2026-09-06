const mongoose = require('mongoose');

const leadSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, trim: true, lowercase: true },
    collegeId: { type: mongoose.Schema.Types.ObjectId, ref: 'College' },
    collegeName: { type: String, trim: true },
    state: { type: String, trim: true },
    courseInterest: { type: String, trim: true },
    preferredLocation: { type: String, trim: true },
    budgetRange: { type: String, trim: true },
    preferredDate: { type: Date },
    preferredTimeSlot: { type: String, trim: true },
    status: {
      type: String,
      enum: ['New', 'Contacted', 'In Progress', 'Enrolled'],
      default: 'New',
    },
    internalNotes: { type: String, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Lead', leadSchema);
