const Template = require('../models/Template');

const templates = [
  {
    name: 'Professional Classic',
    description: 'Clean and professional design perfect for corporate environments and traditional industries.',
    thumbnail: '/templates/professional-classic.jpg',
    category: 'professional',
    isPremium: false,
    layout: 'single-page',
    features: ['Clean Layout', 'Professional Typography', 'Contact Section', 'Experience Timeline'],
    previewUrl: '/preview/professional-classic',
    componentName: 'ProfessionalClassic',
    defaultTheme: {
      primaryColor: '#2563eb',
      secondaryColor: '#64748b',
      fontFamily: 'Inter',
      fontSize: '16px'
    }
  },
  {
    name: 'Creative Portfolio',
    description: 'Modern creative layout perfect for designers, artists, and creative professionals.',
    thumbnail: '/templates/creative-portfolio.jpg',
    category: 'creative',
    isPremium: false,
    layout: 'single-page',
    features: ['Creative Layout', 'Portfolio Gallery', 'Animation Ready', 'Color Customization'],
    previewUrl: '/preview/creative-portfolio',
    componentName: 'CreativePortfolio',
    defaultTheme: {
      primaryColor: '#7c3aed',
      secondaryColor: '#f59e0b',
      fontFamily: 'Poppins',
      fontSize: '16px'
    }
  },
  {
    name: 'Minimal Modern',
    description: 'Clean minimal design with modern typography and plenty of white space.',
    thumbnail: '/templates/minimal-modern.jpg',
    category: 'minimal',
    isPremium: false,
    layout: 'single-page',
    features: ['Minimal Design', 'Typography Focus', 'Mobile First', 'Fast Loading'],
    previewUrl: '/preview/minimal-modern',
    componentName: 'MinimalModern',
    defaultTheme: {
      primaryColor: '#000000',
      secondaryColor: '#6b7280',
      fontFamily: 'Inter',
      fontSize: '16px'
    }
  },
  {
    name: 'Tech Developer',
    description: 'Perfect for software developers and tech professionals with code highlighting.',
    thumbnail: '/templates/tech-developer.jpg',
    category: 'modern',
    isPremium: true,
    layout: 'single-page',
    features: ['Code Syntax Highlighting', 'GitHub Integration', 'Project Showcase', 'Tech Stack Display'],
    previewUrl: '/preview/tech-developer',
    componentName: 'TechDeveloper',
    defaultTheme: {
      primaryColor: '#0f172a',
      secondaryColor: '#10b981',
      fontFamily: 'JetBrains Mono',
      fontSize: '16px'
    }
  },
  {
    name: 'Executive Business',
    description: 'Sophisticated design for executives, consultants, and business professionals.',
    thumbnail: '/templates/executive-business.jpg',
    category: 'professional',
    isPremium: true,
    layout: 'multi-page',
    features: ['Multi-page Layout', 'Executive Summary', 'Testimonials', 'Achievement Metrics'],
    previewUrl: '/preview/executive-business',
    componentName: 'ExecutiveBusiness',
    defaultTheme: {
      primaryColor: '#1f2937',
      secondaryColor: '#d97706',
      fontFamily: 'Playfair Display',
      fontSize: '18px'
    }
  }
];

const seedTemplates = async () => {
  try {
    await Template.deleteMany({});
    await Template.insertMany(templates);
    console.log('Templates seeded successfully');
  } catch (error) {
    console.error('Error seeding templates:', error);
  }
};

module.exports = { seedTemplates, templates };