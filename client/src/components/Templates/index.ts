export { default as ProfessionalClassic } from './ProfessionalClassic';
export { default as CreativePortfolio } from './CreativePortfolio';
export { default as MinimalModern } from './MinimalModern';
export { default as TechDeveloper } from './TechDeveloper';
export { default as ExecutiveBusiness } from './ExecutiveBusiness';

// Template component mapping
export const templateComponents = {
  ProfessionalClassic: () => import('./ProfessionalClassic'),
  CreativePortfolio: () => import('./CreativePortfolio'),
  MinimalModern: () => import('./MinimalModern'),
  TechDeveloper: () => import('./TechDeveloper'),
  ExecutiveBusiness: () => import('./ExecutiveBusiness'),
};

// Get template component by name
export const getTemplateComponent = (componentName: string) => {
  return templateComponents[componentName as keyof typeof templateComponents];
};