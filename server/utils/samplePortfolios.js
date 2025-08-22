const samplePortfolios = {
  'ProfessionalClassic': {
    slug: 'john-doe-professional',
    isPublished: true,
    personalInfo: {
      name: 'John Doe',
      title: 'Senior Software Engineer',
      email: 'john.doe@email.com',
      phone: '+1 (555) 123-4567',
      location: 'San Francisco, CA',
      summary: 'Experienced software engineer with 8+ years of expertise in full-stack development, team leadership, and scalable system architecture. Proven track record of delivering high-quality solutions in fast-paced environments.',
      profileImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
      socialLinks: {
        linkedin: 'https://linkedin.com/in/johndoe',
        github: 'https://github.com/johndoe',
        twitter: 'https://twitter.com/johndoe',
        website: 'https://johndoe.dev'
      }
    },
    experience: [
      {
        company: 'Tech Solutions Inc.',
        position: 'Senior Software Engineer',
        startDate: new Date('2020-03-01'),
        endDate: null,
        current: true,
        description: 'Lead development of microservices architecture serving 10M+ users daily.',
        achievements: [
          'Reduced system response time by 40% through optimization',
          'Led team of 6 developers on critical projects',
          'Implemented CI/CD pipeline reducing deployment time by 60%'
        ]
      },
      {
        company: 'StartupXYZ',
        position: 'Full Stack Developer',
        startDate: new Date('2018-06-01'),
        endDate: new Date('2020-02-29'),
        current: false,
        description: 'Developed and maintained web applications using React, Node.js, and PostgreSQL.',
        achievements: [
          'Built customer dashboard increasing user engagement by 35%',
          'Optimized database queries improving performance by 50%',
          'Mentored 3 junior developers'
        ]
      },
      {
        company: 'WebDev Agency',
        position: 'Junior Developer',
        startDate: new Date('2016-08-01'),
        endDate: new Date('2018-05-31'),
        current: false,
        description: 'Contributed to various client projects using modern web technologies.',
        achievements: [
          'Delivered 15+ client projects on time and budget',
          'Implemented responsive designs for mobile-first approach',
          'Collaborated with designers and project managers'
        ]
      }
    ],
    education: [
      {
        institution: 'University of California, Berkeley',
        degree: 'Bachelor of Science',
        fieldOfStudy: 'Computer Science',
        startDate: new Date('2012-09-01'),
        endDate: new Date('2016-05-31'),
        gpa: '3.8',
        description: 'Focused on software engineering, algorithms, and database systems.'
      }
    ],
    skills: [
      {
        category: 'Programming Languages',
        items: ['JavaScript', 'TypeScript', 'Python', 'Java', 'Go']
      },
      {
        category: 'Frontend',
        items: ['React', 'Vue.js', 'Angular', 'HTML5', 'CSS3', 'Tailwind CSS']
      },
      {
        category: 'Backend',
        items: ['Node.js', 'Express', 'Django', 'Spring Boot', 'GraphQL']
      },
      {
        category: 'Databases',
        items: ['PostgreSQL', 'MongoDB', 'Redis', 'MySQL']
      },
      {
        category: 'DevOps',
        items: ['Docker', 'Kubernetes', 'AWS', 'CI/CD', 'Jenkins']
      }
    ],
    projects: [
      {
        name: 'E-Commerce Platform',
        description: 'Full-stack e-commerce solution with payment integration, inventory management, and analytics dashboard.',
        technologies: ['React', 'Node.js', 'PostgreSQL', 'Stripe', 'AWS'],
        link: 'https://demo-ecommerce.johndoe.dev',
        github: 'https://github.com/johndoe/ecommerce-platform',
        image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop',
        startDate: new Date('2023-01-01'),
        endDate: new Date('2023-06-30')
      },
      {
        name: 'Task Management App',
        description: 'Real-time collaborative task management application with team features and notifications.',
        technologies: ['Vue.js', 'Express', 'MongoDB', 'Socket.io', 'Docker'],
        link: 'https://taskmanager.johndoe.dev',
        github: 'https://github.com/johndoe/task-manager',
        image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop',
        startDate: new Date('2022-08-01'),
        endDate: new Date('2022-12-31')
      }
    ],
    certifications: [
      {
        name: 'AWS Solutions Architect Professional',
        issuer: 'Amazon Web Services',
        date: new Date('2023-03-15'),
        credentialId: 'AWS-SAP-2023-001',
        credentialUrl: 'https://aws.amazon.com/verification'
      },
      {
        name: 'Certified Kubernetes Administrator',
        issuer: 'Cloud Native Computing Foundation',
        date: new Date('2022-11-20'),
        credentialId: 'CKA-2022-456',
        credentialUrl: 'https://cncf.io/certification/verify'
      }
    ],
    languages: [
      { language: 'English', proficiency: 'Native' },
      { language: 'Spanish', proficiency: 'Conversational' },
      { language: 'Mandarin', proficiency: 'Basic' }
    ],
    theme: {
      primaryColor: '#2563eb',
      secondaryColor: '#64748b',
      fontFamily: 'Inter',
      fontSize: '16px'
    }
  },

  'CreativePortfolio': {
    slug: 'sarah-wilson-creative',
    isPublished: true,
    personalInfo: {
      name: 'Sarah Wilson',
      title: 'Creative Director & UI/UX Designer',
      email: 'sarah@creativestudio.com',
      phone: '+1 (555) 987-6543',
      location: 'New York, NY',
      summary: 'Passionate creative director with 6+ years of experience in digital design, brand identity, and user experience. I create meaningful connections between brands and users through innovative design solutions.',
      profileImage: 'https://images.unsplash.com/photo-1494790108755-2616b612b37c?w=400&h=400&fit=crop&crop=face',
      socialLinks: {
        linkedin: 'https://linkedin.com/in/sarahwilson',
        github: 'https://github.com/sarahwilson',
        twitter: 'https://twitter.com/sarahwilson',
        website: 'https://sarahwilson.design'
      }
    },
    experience: [
      {
        company: 'Creative Studio Co.',
        position: 'Creative Director',
        startDate: new Date('2022-01-01'),
        endDate: null,
        current: true,
        description: 'Leading creative vision and design strategy for Fortune 500 clients.',
        achievements: [
          'Increased client satisfaction by 45% through design process optimization',
          'Led rebranding projects for 10+ major clients',
          'Built and managed creative team of 8 designers'
        ]
      },
      {
        company: 'Digital Agency Pro',
        position: 'Senior UI/UX Designer',
        startDate: new Date('2019-03-01'),
        endDate: new Date('2021-12-31'),
        current: false,
        description: 'Designed user interfaces and experiences for mobile and web applications.',
        achievements: [
          'Improved user engagement by 60% through UX research and testing',
          'Created design system used across 20+ projects',
          'Won "Best Mobile App Design" award in 2021'
        ]
      }
    ],
    education: [
      {
        institution: 'Parsons School of Design',
        degree: 'Bachelor of Fine Arts',
        fieldOfStudy: 'Communication Design',
        startDate: new Date('2015-09-01'),
        endDate: new Date('2019-05-31'),
        gpa: '3.9',
        description: 'Specialized in digital design, typography, and brand identity.'
      }
    ],
    skills: [
      {
        category: 'Design Tools',
        items: ['Figma', 'Adobe Creative Suite', 'Sketch', 'Principle', 'Framer']
      },
      {
        category: 'UI/UX',
        items: ['User Research', 'Wireframing', 'Prototyping', 'Design Systems', 'Usability Testing']
      },
      {
        category: 'Frontend',
        items: ['HTML5', 'CSS3', 'JavaScript', 'React', 'SASS']
      },
      {
        category: 'Creative',
        items: ['Brand Identity', 'Typography', 'Color Theory', 'Photography', 'Illustration']
      }
    ],
    projects: [
      {
        name: 'FinTech Mobile App',
        description: 'Complete UI/UX design for a revolutionary mobile banking application with focus on accessibility and user experience.',
        technologies: ['Figma', 'Principle', 'User Research', 'A/B Testing'],
        link: 'https://dribbble.com/shots/fintech-app',
        image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=400&fit=crop',
        startDate: new Date('2023-03-01'),
        endDate: new Date('2023-08-31')
      },
      {
        name: 'E-learning Platform',
        description: 'Redesigned educational platform interface improving student engagement and learning outcomes.',
        technologies: ['Figma', 'User Testing', 'Design System', 'Accessibility'],
        link: 'https://behance.net/gallery/elearning-platform',
        image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop',
        startDate: new Date('2022-10-01'),
        endDate: new Date('2023-02-28')
      }
    ],
    certifications: [
      {
        name: 'Google UX Design Professional Certificate',
        issuer: 'Google',
        date: new Date('2023-01-15'),
        credentialId: 'GUX-2023-789',
        credentialUrl: 'https://coursera.org/verify/professional-cert'
      }
    ],
    languages: [
      { language: 'English', proficiency: 'Native' },
      { language: 'French', proficiency: 'Fluent' }
    ],
    theme: {
      primaryColor: '#7c3aed',
      secondaryColor: '#f59e0b',
      fontFamily: 'Poppins',
      fontSize: '16px'
    }
  },

  'MinimalModern': {
    slug: 'alex-chen-minimal',
    isPublished: true,
    personalInfo: {
      name: 'Alex Chen',
      title: 'Product Manager',
      email: 'alex.chen@productco.com',
      phone: '+1 (555) 456-7890',
      location: 'Seattle, WA',
      summary: 'Strategic product manager with expertise in data-driven decision making and user-centered design. Proven track record of launching successful products that drive business growth.',
      profileImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
      socialLinks: {
        linkedin: 'https://linkedin.com/in/alexchen',
        twitter: 'https://twitter.com/alexchen',
        website: 'https://alexchen.pm'
      }
    },
    experience: [
      {
        company: 'ProductCo',
        position: 'Senior Product Manager',
        startDate: new Date('2021-01-01'),
        endDate: null,
        current: true,
        description: 'Leading product strategy and roadmap for SaaS platform serving 50K+ users.',
        achievements: [
          'Increased user retention by 35% through feature optimization',
          'Launched 3 major product features ahead of schedule',
          'Led cross-functional team of 12 members'
        ]
      },
      {
        company: 'TechStart',
        position: 'Product Manager',
        startDate: new Date('2019-06-01'),
        endDate: new Date('2020-12-31'),
        current: false,
        description: 'Managed product lifecycle from concept to launch for mobile applications.',
        achievements: [
          'Delivered MVP 2 weeks ahead of schedule',
          'Achieved 4.8/5 app store rating through user feedback integration',
          'Grew monthly active users by 150%'
        ]
      }
    ],
    education: [
      {
        institution: 'Stanford University',
        degree: 'Master of Business Administration',
        fieldOfStudy: 'Technology Management',
        startDate: new Date('2017-09-01'),
        endDate: new Date('2019-06-30'),
        gpa: '3.7',
        description: 'Focused on product management, strategy, and technology innovation.'
      }
    ],
    skills: [
      {
        category: 'Product Management',
        items: ['Product Strategy', 'Roadmapping', 'User Research', 'A/B Testing', 'Analytics']
      },
      {
        category: 'Tools',
        items: ['Jira', 'Confluence', 'Figma', 'Mixpanel', 'Google Analytics']
      },
      {
        category: 'Methodologies',
        items: ['Agile', 'Scrum', 'Lean Startup', 'Design Thinking', 'OKRs']
      }
    ],
    projects: [
      {
        name: 'Mobile Analytics Dashboard',
        description: 'Led development of comprehensive analytics dashboard providing actionable insights for mobile app performance.',
        technologies: ['Product Strategy', 'User Research', 'Agile', 'Analytics'],
        link: 'https://productco.com/analytics-dashboard',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
        startDate: new Date('2023-01-01'),
        endDate: new Date('2023-06-30')
      }
    ],
    certifications: [
      {
        name: 'Certified Scrum Product Owner',
        issuer: 'Scrum Alliance',
        date: new Date('2022-08-15'),
        credentialId: 'CSPO-2022-123',
        credentialUrl: 'https://scrumalliance.org/verify'
      }
    ],
    languages: [
      { language: 'English', proficiency: 'Native' },
      { language: 'Mandarin', proficiency: 'Native' }
    ],
    theme: {
      primaryColor: '#000000',
      secondaryColor: '#6b7280',
      fontFamily: 'Inter',
      fontSize: '16px'
    }
  },

  'TechDeveloper': {
    slug: 'maya-patel-tech',
    isPublished: true,
    personalInfo: {
      name: 'Maya Patel',
      title: 'Full Stack Developer & Open Source Contributor',
      email: 'maya@devworld.com',
      phone: '+1 (555) 321-9876',
      location: 'Austin, TX',
      summary: 'Passionate full-stack developer with expertise in modern web technologies and cloud infrastructure. Active open source contributor with 50+ repositories and 10K+ GitHub stars.',
      profileImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face',
      socialLinks: {
        linkedin: 'https://linkedin.com/in/mayapatel',
        github: 'https://github.com/mayapatel',
        twitter: 'https://twitter.com/mayapatdev',
        website: 'https://mayapatel.dev'
      }
    },
    experience: [
      {
        company: 'CloudTech Solutions',
        position: 'Senior Full Stack Developer',
        startDate: new Date('2022-03-01'),
        endDate: null,
        current: true,
        description: 'Building scalable web applications and cloud-native solutions.',
        achievements: [
          'Architected microservices handling 1M+ requests/day',
          'Reduced cloud costs by 30% through optimization',
          'Mentored 5 junior developers in best practices'
        ]
      },
      {
        company: 'DevStartup Inc.',
        position: 'Full Stack Developer',
        startDate: new Date('2020-08-01'),
        endDate: new Date('2022-02-28'),
        current: false,
        description: 'Developed full-stack applications using React, Node.js, and cloud services.',
        achievements: [
          'Built real-time collaboration features using WebSocket',
          'Implemented automated testing reducing bugs by 40%',
          'Contributed to 15+ open source projects'
        ]
      }
    ],
    education: [
      {
        institution: 'University of Texas at Austin',
        degree: 'Bachelor of Science',
        fieldOfStudy: 'Computer Science',
        startDate: new Date('2016-09-01'),
        endDate: new Date('2020-05-31'),
        gpa: '3.85',
        description: 'Specialized in software engineering and distributed systems.'
      }
    ],
    skills: [
      {
        category: 'Languages',
        items: ['JavaScript', 'TypeScript', 'Python', 'Rust', 'Go', 'Java']
      },
      {
        category: 'Frontend',
        items: ['React', 'Next.js', 'Vue.js', 'Svelte', 'WebAssembly']
      },
      {
        category: 'Backend',
        items: ['Node.js', 'Express', 'FastAPI', 'GraphQL', 'gRPC']
      },
      {
        category: 'Cloud & DevOps',
        items: ['AWS', 'GCP', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions']
      },
      {
        category: 'Databases',
        items: ['PostgreSQL', 'MongoDB', 'Redis', 'Elasticsearch', 'CassandraDB']
      }
    ],
    projects: [
      {
        name: 'DevTools Extension',
        description: 'Browser extension for developers with 100K+ users. Features include code formatting, API testing, and performance monitoring.',
        technologies: ['TypeScript', 'React', 'Chrome APIs', 'WebSockets'],
        link: 'https://chrome.google.com/webstore/detail/devtools',
        github: 'https://github.com/mayapatel/devtools-extension',
        image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop',
        startDate: new Date('2023-01-01'),
        endDate: new Date('2023-09-30')
      },
      {
        name: 'Real-time Chat Platform',
        description: 'Scalable real-time messaging platform supporting 10K+ concurrent users with end-to-end encryption.',
        technologies: ['Node.js', 'Socket.io', 'Redis', 'PostgreSQL', 'Docker'],
        link: 'https://chatplatform.mayapatel.dev',
        github: 'https://github.com/mayapatel/realtime-chat',
        image: 'https://images.unsplash.com/photo-1577563908411-5077b6dc7624?w=600&h=400&fit=crop',
        startDate: new Date('2022-06-01'),
        endDate: new Date('2022-12-31')
      },
      {
        name: 'Machine Learning API',
        description: 'RESTful API for machine learning models with auto-scaling capabilities and monitoring dashboard.',
        technologies: ['Python', 'FastAPI', 'TensorFlow', 'Docker', 'Kubernetes'],
        github: 'https://github.com/mayapatel/ml-api',
        image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=600&h=400&fit=crop',
        startDate: new Date('2023-10-01'),
        endDate: null
      }
    ],
    certifications: [
      {
        name: 'AWS Solutions Architect Associate',
        issuer: 'Amazon Web Services',
        date: new Date('2023-04-20'),
        credentialId: 'AWS-SAA-2023-555',
        credentialUrl: 'https://aws.amazon.com/verification'
      },
      {
        name: 'Google Cloud Professional Developer',
        issuer: 'Google Cloud',
        date: new Date('2022-12-10'),
        credentialId: 'GCP-PD-2022-888',
        credentialUrl: 'https://cloud.google.com/certification'
      }
    ],
    languages: [
      { language: 'English', proficiency: 'Fluent' },
      { language: 'Hindi', proficiency: 'Native' },
      { language: 'Gujarati', proficiency: 'Native' }
    ],
    customSections: [
      {
        title: 'Open Source Contributions',
        content: 'Active contributor to popular open source projects including React, Node.js ecosystem packages, and developer tools. Maintaining 15+ npm packages with 1M+ weekly downloads combined.'
      }
    ],
    theme: {
      primaryColor: '#0f172a',
      secondaryColor: '#10b981',
      fontFamily: 'JetBrains Mono',
      fontSize: '16px'
    }
  },

  'ExecutiveBusiness': {
    slug: 'robert-johnson-executive',
    isPublished: true,
    personalInfo: {
      name: 'Robert Johnson',
      title: 'Chief Technology Officer',
      email: 'robert.johnson@techcorp.com',
      phone: '+1 (555) 111-2222',
      location: 'San Francisco, CA',
      summary: 'Visionary technology executive with 15+ years of experience leading digital transformation initiatives and building high-performing engineering teams. Proven track record of scaling organizations from startup to IPO.',
      profileImage: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=face',
      socialLinks: {
        linkedin: 'https://linkedin.com/in/robertjohnson',
        twitter: 'https://twitter.com/rjohnsontech',
        website: 'https://robertjohnson.tech'
      }
    },
    experience: [
      {
        company: 'TechCorp International',
        position: 'Chief Technology Officer',
        startDate: new Date('2020-01-01'),
        endDate: null,
        current: true,
        description: 'Leading technology strategy and innovation for Fortune 500 company with 10,000+ employees.',
        achievements: [
          'Led digital transformation resulting in $50M annual cost savings',
          'Built and scaled engineering organization from 50 to 300+ engineers',
          'Implemented cloud-first strategy reducing infrastructure costs by 40%',
          'Established innovation lab driving 5 patents and 2 product launches'
        ]
      },
      {
        company: 'StartupUnicorn',
        position: 'VP of Engineering',
        startDate: new Date('2017-03-01'),
        endDate: new Date('2019-12-31'),
        current: false,
        description: 'Scaled engineering team through Series A to IPO, managing platform serving 50M+ users.',
        achievements: [
          'Led company through successful IPO valuation of $2.5B',
          'Grew engineering team from 15 to 120 engineers',
          'Architected platform scaling from 1M to 50M users',
          'Implemented DevOps practices reducing deployment time by 90%'
        ]
      },
      {
        company: 'Enterprise Solutions LLC',
        position: 'Senior Engineering Manager',
        startDate: new Date('2014-06-01'),
        endDate: new Date('2017-02-28'),
        current: false,
        description: 'Managed multiple engineering teams developing enterprise software solutions.',
        achievements: [
          'Delivered 10+ enterprise projects with 99% on-time delivery',
          'Reduced technical debt by 60% through systematic refactoring',
          'Mentored 25+ engineers with 90% promotion rate',
          'Implemented agile practices improving team velocity by 45%'
        ]
      }
    ],
    education: [
      {
        institution: 'Stanford University',
        degree: 'Master of Business Administration',
        fieldOfStudy: 'Technology Management',
        startDate: new Date('2012-09-01'),
        endDate: new Date('2014-06-30'),
        gpa: '3.9',
        description: 'Focused on technology strategy, leadership, and innovation management.'
      },
      {
        institution: 'MIT',
        degree: 'Master of Science',
        fieldOfStudy: 'Computer Science',
        startDate: new Date('2007-09-01'),
        endDate: new Date('2009-06-30'),
        gpa: '3.8',
        description: 'Specialized in distributed systems and software engineering.'
      }
    ],
    skills: [
      {
        category: 'Leadership',
        items: ['Team Building', 'Strategic Planning', 'Change Management', 'Executive Communication']
      },
      {
        category: 'Technology Strategy',
        items: ['Digital Transformation', 'Cloud Architecture', 'DevOps', 'Cybersecurity', 'AI/ML Strategy']
      },
      {
        category: 'Business',
        items: ['P&L Management', 'Budget Planning', 'Vendor Management', 'Risk Assessment']
      },
      {
        category: 'Technical',
        items: ['System Architecture', 'Microservices', 'API Design', 'Database Design', 'Performance Optimization']
      }
    ],
    projects: [
      {
        name: 'Global Cloud Migration',
        description: 'Led enterprise-wide cloud migration initiative moving 200+ applications to AWS, resulting in 40% cost reduction and improved scalability.',
        technologies: ['AWS', 'Kubernetes', 'Terraform', 'Migration Strategy'],
        startDate: new Date('2021-01-01'),
        endDate: new Date('2022-06-30')
      },
      {
        name: 'AI-Powered Analytics Platform',
        description: 'Spearheaded development of machine learning platform providing real-time insights for business decision making.',
        technologies: ['Machine Learning', 'Big Data', 'Real-time Analytics', 'Python'],
        startDate: new Date('2022-07-01'),
        endDate: new Date('2023-12-31')
      }
    ],
    certifications: [
      {
        name: 'AWS Certified Solutions Architect Professional',
        issuer: 'Amazon Web Services',
        date: new Date('2023-02-15'),
        credentialId: 'AWS-SAP-EXEC-001',
        credentialUrl: 'https://aws.amazon.com/verification'
      },
      {
        name: 'Certified Information Security Manager',
        issuer: 'ISACA',
        date: new Date('2022-09-20'),
        credentialId: 'CISM-2022-789',
        credentialUrl: 'https://isaca.org/verification'
      }
    ],
    languages: [
      { language: 'English', proficiency: 'Native' },
      { language: 'Spanish', proficiency: 'Conversational' },
      { language: 'Japanese', proficiency: 'Basic' }
    ],
    customSections: [
      {
        title: 'Board Positions & Advisory Roles',
        content: 'Serving on the technical advisory board of 3 early-stage startups. Former board member of TechFoundation, a non-profit focused on technology education.'
      },
      {
        title: 'Speaking & Publications',
        content: 'Regular speaker at technology conferences including AWS re:Invent, DockerCon, and KubeCon. Published 15+ articles on technology leadership and digital transformation.'
      }
    ],
    theme: {
      primaryColor: '#1f2937',
      secondaryColor: '#d97706',
      fontFamily: 'Playfair Display',
      fontSize: '18px'
    }
  }
};

module.exports = samplePortfolios;