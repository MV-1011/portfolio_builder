const mongoose = require('mongoose');
const Portfolio = require('../models/Portfolio');
const Template = require('../models/Template');
const User = require('../models/User');
const samplePortfolios = require('./samplePortfolios');

const createSampleUser = async () => {
  try {
    // Check if sample user already exists
    let sampleUser = await User.findOne({ email: 'demo@portfoliobuilder.com' });
    
    if (!sampleUser) {
      sampleUser = new User({
        name: 'Demo User',
        email: 'demo@portfoliobuilder.com',
        password: 'demopassword123' // This will be hashed by the pre-save middleware
      });
      await sampleUser.save();
      console.log('✅ Sample user created');
    } else {
      console.log('✓ Sample user already exists');
    }
    
    return sampleUser;
  } catch (error) {
    console.error('❌ Error creating sample user:', error);
    throw error;
  }
};

const seedSamplePortfolios = async () => {
  try {
    console.log('🌱 Starting sample portfolio seeding...');
    
    // Get all templates
    const templates = await Template.find();
    if (templates.length === 0) {
      throw new Error('No templates found. Please seed templates first.');
    }
    
    // Create sample user
    const sampleUser = await createSampleUser();
    
    // Clear existing sample portfolios
    await Portfolio.deleteMany({ user: sampleUser._id });
    console.log('🗑️  Cleared existing sample portfolios');
    
    const createdPortfolios = [];
    
    for (const template of templates) {
      const sampleData = samplePortfolios[template.componentName];
      
      if (sampleData) {
        const portfolio = new Portfolio({
          ...sampleData,
          user: sampleUser._id,
          template: template._id,
          createdAt: new Date(),
          updatedAt: new Date()
        });
        
        await portfolio.save();
        createdPortfolios.push(portfolio);
        console.log(`✅ Created sample portfolio for ${template.name} (${template.componentName})`);
      } else {
        console.log(`⚠️  No sample data found for template: ${template.componentName}`);
      }
    }
    
    // Update user's portfolios array
    sampleUser.portfolios = createdPortfolios.map(p => p._id);
    await sampleUser.save();
    
    console.log(`🎉 Successfully created ${createdPortfolios.length} sample portfolios!`);
    
    return {
      user: sampleUser,
      portfolios: createdPortfolios,
      templates
    };
    
  } catch (error) {
    console.error('❌ Error seeding sample portfolios:', error);
    throw error;
  }
};

module.exports = { seedSamplePortfolios, createSampleUser };