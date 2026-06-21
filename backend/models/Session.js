const mongoose = require('mongoose');

const sessionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  module: { type: String, enum: ['sign-to-text', 'sign-to-speech', 'speech-to-text', 'text-to-sign'] },
  inputData: { type: String },
  outputData: { type: String },
  language: { type: String, default: 'en' },
  emotion: { type: String, default: 'neutral' },
  duration: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Session', sessionSchema);
