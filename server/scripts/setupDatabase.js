const mongoose = require('mongoose');
const { seedTemplates } = require('../utils/seedTemplates');
const { seedSamplePortfolios } = require('../utils/seedSamplePortfolios');
require('dotenv').config();

// Import models to register them
require('../models/User');
require('../models/Portfolio');
require('../models/Template');

const setupDatabase = async () => {
  try {
    console.log('🔌 Connecting to MongoDB...');
    
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log('✅ Connected to MongoDB successfully!');
    console.log(`📊 Database: ${mongoose.connection.db.databaseName}`);
    
    // Check existing collections
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log('📁 Existing collections:', collections.map(c => c.name));
    
    // Create collections if they don't exist
    const requiredCollections = ['users', 'portfolios', 'templates'];
    
    for (const collectionName of requiredCollections) {
      const exists = collections.some(c => c.name === collectionName);
      if (!exists) {
        await mongoose.connection.db.createCollection(collectionName);
        console.log(`📂 Created collection: ${collectionName}`);
      } else {
        console.log(`✓ Collection already exists: ${collectionName}`);
      }
    }
    
    // Seed templates
    console.log('🌱 Seeding templates...');
    await seedTemplates();
    console.log('✅ Templates seeded successfully!');
    
    // Seed sample portfolios
    console.log('🌱 Seeding sample portfolios...');
    await seedSamplePortfolios();
    console.log('✅ Sample portfolios seeded successfully!');
    
    // Display final status
    const finalCollections = await mongoose.connection.db.listCollections().toArray();
    console.log('\n📋 Final database status:');
    console.log(`Database: ${mongoose.connection.db.databaseName}`);
    console.log('Collections:', finalCollections.map(c => c.name).join(', '));
    
    // Get collection stats
    for (const collection of finalCollections) {
      const stats = await mongoose.connection.db.collection(collection.name).countDocuments();
      console.log(`  - ${collection.name}: ${stats} documents`);
    }
    
    console.log('\n🎉 Database setup completed successfully!');
    
  } catch (error) {
    console.error('❌ Error setting up database:', error);
  } finally {
    await mongoose.connection.close();
    console.log('🔌 Database connection closed');
    process.exit(0);
  }
};

// Run the setup
setupDatabase();