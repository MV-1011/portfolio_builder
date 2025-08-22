export interface User {
  id: string;
  name: string;
  email: string;
  profilePicture?: string;
}

export interface Portfolio {
  _id: string;
  user: string;
  template: Template;
  slug: string;
  isPublished: boolean;
  personalInfo: PersonalInfo;
  experience: Experience[];
  education: Education[];
  skills: Skill[];
  projects: Project[];
  certifications: Certification[];
  languages: Language[];
  customSections: CustomSection[];
  theme: Theme;
  createdAt: Date;
  updatedAt: Date;
}

export interface Template {
  _id: string;
  name: string;
  description: string;
  thumbnail: string;
  category: 'professional' | 'creative' | 'minimal' | 'modern' | 'classic';
  isPremium: boolean;
  layout: 'single-page' | 'multi-page';
  features: string[];
  previewUrl: string;
  componentName: string;
  defaultTheme: Theme;
}

export interface PersonalInfo {
  name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  summary: string;
  profileImage: string;
  socialLinks: {
    linkedin: string;
    github: string;
    twitter: string;
    website: string;
  };
}

export interface Experience {
  company: string;
  position: string;
  startDate: Date;
  endDate?: Date;
  current: boolean;
  description: string;
  achievements: string[];
}

export interface Education {
  institution: string;
  degree: string;
  fieldOfStudy: string;
  startDate: Date;
  endDate?: Date;
  gpa?: string;
  description: string;
}

export interface Skill {
  category: string;
  items: string[];
}

export interface Project {
  name: string;
  description: string;
  technologies: string[];
  link?: string;
  github?: string;
  image?: string;
  startDate: Date;
  endDate?: Date;
}

export interface Certification {
  name: string;
  issuer: string;
  date: Date;
  credentialId?: string;
  credentialUrl?: string;
}

export interface Language {
  language: string;
  proficiency: string;
}

export interface CustomSection {
  title: string;
  content: string;
}

export interface Theme {
  primaryColor: string;
  secondaryColor: string;
  fontFamily: string;
  fontSize: string;
}

export interface ResumeParseResult {
  personalInfo: Partial<PersonalInfo>;
  experience: Partial<Experience>[];
  education: Partial<Education>[];
  skills: string[];
  rawText: string;
}