const multer = require('multer');
const path = require('path');
const fs = require('fs').promises;
const pdfParse = require('pdf-parse');
const mammoth = require('mammoth');

const storage = multer.diskStorage({
  destination: async (req, file, cb) => {
    const uploadPath = 'uploads/resumes';
    await fs.mkdir(uploadPath, { recursive: true });
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /pdf|docx|doc/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only PDF and Word documents are allowed'));
    }
  }
}).single('resume');

const parseResume = async (filePath, fileType) => {
  let text = '';
  
  try {
    if (fileType === '.pdf') {
      const dataBuffer = await fs.readFile(filePath);
      const data = await pdfParse(dataBuffer);
      text = data.text;
    } else if (fileType === '.docx') {
      const result = await mammoth.extractRawText({ path: filePath });
      text = result.value;
    }

    const extractedData = {
      personalInfo: extractPersonalInfo(text),
      experience: extractExperience(text),
      education: extractEducation(text),
      skills: extractSkills(text),
      rawText: text
    };

    return extractedData;
  } catch (error) {
    throw new Error('Failed to parse resume: ' + error.message);
  }
};

const extractPersonalInfo = (text) => {
  const info = {};
  
  const emailRegex = /([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9_-]+)/;
  const phoneRegex = /(\+?\d{1,3}[-.\s]?\(?\d{1,3}\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9})/;
  const linkedinRegex = /linkedin\.com\/in\/([a-zA-Z0-9-]+)/;
  const githubRegex = /github\.com\/([a-zA-Z0-9-]+)/;
  
  const emailMatch = text.match(emailRegex);
  if (emailMatch) info.email = emailMatch[1];
  
  const phoneMatch = text.match(phoneRegex);
  if (phoneMatch) info.phone = phoneMatch[1];
  
  const linkedinMatch = text.match(linkedinRegex);
  if (linkedinMatch) info.linkedin = `https://linkedin.com/in/${linkedinMatch[1]}`;
  
  const githubMatch = text.match(githubRegex);
  if (githubMatch) info.github = `https://github.com/${githubMatch[1]}`;
  
  const lines = text.split('\n').filter(line => line.trim());
  if (lines.length > 0 && lines[0].length < 100) {
    info.name = lines[0].trim();
  }
  
  return info;
};

const extractExperience = (text) => {
  const experience = [];
  const experienceSection = text.match(/(?:EXPERIENCE|WORK EXPERIENCE|EMPLOYMENT)([\s\S]*?)(?:EDUCATION|SKILLS|PROJECTS|$)/i);
  
  if (experienceSection) {
    const experienceText = experienceSection[1];
    const jobBlocks = experienceText.split(/\n{2,}/);
    
    jobBlocks.forEach(block => {
      if (block.trim()) {
        const lines = block.split('\n').filter(line => line.trim());
        if (lines.length > 0) {
          experience.push({
            position: lines[0],
            description: lines.slice(1).join(' ')
          });
        }
      }
    });
  }
  
  return experience;
};

const extractEducation = (text) => {
  const education = [];
  const educationSection = text.match(/(?:EDUCATION)([\s\S]*?)(?:SKILLS|EXPERIENCE|PROJECTS|CERTIFICATIONS|$)/i);
  
  if (educationSection) {
    const educationText = educationSection[1];
    const eduBlocks = educationText.split(/\n{2,}/);
    
    eduBlocks.forEach(block => {
      if (block.trim()) {
        const lines = block.split('\n').filter(line => line.trim());
        if (lines.length > 0) {
          education.push({
            institution: lines[0],
            details: lines.slice(1).join(' ')
          });
        }
      }
    });
  }
  
  return education;
};

const extractSkills = (text) => {
  const skills = [];
  const skillsSection = text.match(/(?:SKILLS|TECHNICAL SKILLS|CORE COMPETENCIES)([\s\S]*?)(?:EXPERIENCE|EDUCATION|PROJECTS|CERTIFICATIONS|$)/i);
  
  if (skillsSection) {
    const skillsText = skillsSection[1];
    const skillItems = skillsText.split(/[,;•·▪▸\n]/);
    
    skillItems.forEach(skill => {
      const cleanSkill = skill.trim().replace(/^[-–—]\s*/, '');
      if (cleanSkill && cleanSkill.length > 1 && cleanSkill.length < 50) {
        skills.push(cleanSkill);
      }
    });
  }
  
  return skills;
};

exports.uploadResume = async (req, res) => {
  upload(req, res, async (err) => {
    if (err) {
      return res.status(400).json({ error: err.message });
    }

    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    try {
      const fileType = path.extname(req.file.originalname).toLowerCase();
      const parsedData = await parseResume(req.file.path, fileType);
      
      res.json({
        message: 'Resume uploaded and parsed successfully',
        data: parsedData,
        file: {
          filename: req.file.filename,
          originalName: req.file.originalname,
          size: req.file.size
        }
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });
};