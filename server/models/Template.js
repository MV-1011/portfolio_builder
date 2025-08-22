const mongoose = require('mongoose');

const templateSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true
  },
  description: String,
  thumbnail: String,
  category: {
    type: String,
    enum: ['professional', 'creative', 'minimal', 'modern', 'classic'],
    default: 'professional'
  },
  isPremium: {
    type: Boolean,
    default: false
  },
  layout: {
    type: String,
    enum: ['single-page', 'multi-page'],
    default: 'single-page'
  },
  features: [String],
  previewUrl: String,
  componentName: {
    type: String,
    required: true
  },
  defaultTheme: {
    primaryColor: String,
    secondaryColor: String,
    fontFamily: String,
    fontSize: String
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Template', templateSchema);