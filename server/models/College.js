const mongoose = require('mongoose');

const collegeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    country: { type: String, required: true, trim: true },
    state: { type: String, trim: true },
    city: { type: String, trim: true },
    course: { type: String, required: true, trim: true },
    stream: { type: String, required: true, trim: true },
    preferenceTier: {
      type: String,
      enum: ['Standard', 'Top Recognized Pathway', 'Featured'],
      default: 'Standard',
      trim: true,
    },
    courseDurationYears: { type: Number, required: true, min: 1, max: 12 },
    collegeType: { type: String, enum: ['Government', 'Private', 'Deemed'], trim: true },
    tuitionFee: { type: Number, min: 0 },
    hostelFee: { type: Number, min: 0 },
    totalPackageCost: { type: Number, min: 0 },
    countryRank: { type: Number, min: 0 },
    intakeMonth: { type: String, trim: true },
    cutoffRank: { type: Number, min: 0 },
    cutoffExam: { type: String, trim: true },
    cutoffScore: { type: String, trim: true },
    seatMatrix: { type: String, trim: true },
    mediumOfInstruction: { type: String, trim: true },
    isNmcRecognized: { type: Boolean, default: false },
    isWhoApproved: { type: Boolean, default: false },
    imageUrl: { type: String, trim: true },
    description: { type: String, trim: true },
    officialWebsiteUrl: { type: String, trim: true },
    officialPortalUrl: { type: String, trim: true },
    accreditationTags: [{ type: String, trim: true }],
  },
  { timestamps: true }
);

collegeSchema.index({ country: 1, state: 1, course: 1 });

module.exports = mongoose.model('College', collegeSchema);
