const express = require('express');
const router = express.Router();
const Template = require('../models/Template');
const Portfolio = require('../models/Portfolio');
const User = require('../models/User');

router.get('/', async (req, res) => {
  try {
    const templates = await Template.find();
    res.json(templates);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all templates with their sample portfolios
router.get('/with-samples/all', async (req, res) => {
  try {
    const templates = await Template.find();
    const sampleUser = await User.findOne({ email: 'demo@portfoliobuilder.com' });
    
    if (!sampleUser) {
      return res.json(templates.map(template => ({
        template,
        samplePortfolio: null
      })));
    }

    const templatesWithSamples = await Promise.all(
      templates.map(async (template) => {
        const samplePortfolio = await Portfolio.findOne({
          template: template._id,
          user: sampleUser._id
        });
        
        return {
          template,
          samplePortfolio
        };
      })
    );

    res.json(templatesWithSamples);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const template = await Template.findById(req.params.id);
    if (!template) {
      return res.status(404).json({ error: 'Template not found' });
    }
    res.json(template);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get sample portfolio for a specific template
router.get('/:id/sample', async (req, res) => {
  try {
    const template = await Template.findById(req.params.id);
    if (!template) {
      return res.status(404).json({ error: 'Template not found' });
    }

    // Find sample portfolio for this template
    const sampleUser = await User.findOne({ email: 'demo@portfoliobuilder.com' });
    if (!sampleUser) {
      return res.status(404).json({ error: 'Sample portfolios not available. Please run database setup.' });
    }

    const samplePortfolio = await Portfolio.findOne({
      template: template._id,
      user: sampleUser._id
    }).populate('template');

    if (!samplePortfolio) {
      return res.status(404).json({ error: 'Sample portfolio not found for this template' });
    }

    res.json(samplePortfolio);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;