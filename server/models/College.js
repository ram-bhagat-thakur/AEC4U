const mongoose = require('mongoose');

const collegeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    country: { type: String, required: true, trim: true },
    state: { type: String, trim: true },
    city: { type: String, trim: true },
    course: { type: String, required: true, trim: true },
    collegeType: { type: String, enum: ['Government', 'Private', 'Deemed'], trim: true },
    tuitionFee: { type: Number, min: 0 },
    hostelFee: { type: Number, min: 0 },
    totalPackageCost: { type: Number, min: 0 },
    countryRank: { type: Number, min: 0 },
    intakeMonth: { type: String, trim: true },
    cutoffRank: { type: Number, min: 0 },
    seatMatrix: { type: String, trim: true },
    mediumOfInstruction: { type: String, trim: true },
    isNmcRecognized: { type: Boolean, default: false },
    isWhoApproved: { type: Boolean, default: false },
    imageUrl: { type: String, trim: true },
    description: { type: String, trim: true },
  },
  { timestamps: true }
);

collegeSchema.index({ country: 1, state: 1, course: 1 });

module.exports = mongoose.model('College', collegeSchema);
