export type IndustryCategory = 
  | 'hospitals'
  | 'schools'
  | 'ngos'
  | 'local_businesses'
  | 'real_estate'
  | 'clinics'
  | 'printing'
  | 'smbs'
  | 'startups';

export interface IndustryItem {
  id: IndustryCategory;
  name: string;
  iconName: string;
  tagline: string;
  problem: string;
  solution: string;
  keyFeatures: string[];
  recommendedPackage: string;
  conversionBenefit: string;
  deliveryDays: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  category: 'core' | 'specialized' | 'marketing' | 'maintenance';
  description: string;
  businessBenefit: string;
  features: string[];
  estimatedDays: string;
  startingPrice: string;
  targetIndustries: string[];
  iconName: string;
}

export type PortfolioCategory = 'live_projects' | 'ui_concepts' | 'experiments_components';
export type PortfolioStatus = 'Live Project' | 'Concept UI' | 'Design Prototype' | 'Reusable Component' | 'In Development' | 'Completed';

export interface PortfolioItem {
  id: string;
  title: string;
  category: PortfolioCategory;
  categoryBadge: string;
  status: PortfolioStatus;
  projectType: string;
  overview: string;
  problem: string;
  solution: string;
  keyFeatures: string[];
  uiHighlights: string[];
  techStack: string[];
  heroImage: string;
  liveUrl?: string;
  githubUrl?: string;
  isRealProject: boolean;
  lighthouseScore?: {
    performance: number;
    accessibility: number;
    bestPractices: number;
    seo: number;
  };
}

export interface ProjectCaseStudy {
  id: string;
  title: string;
  clientType: string;
  industry: IndustryCategory;
  tagline: string;
  problem: string;
  solution: string;
  results: {
    metric: string;
    label: string;
  }[];
  heroImage: string;
  techStack: string[];
  liveFeatures: string[];
  lighthouseScore: {
    performance: number;
    accessibility: number;
    bestPractices: number;
    seo: number;
  };
}

export interface TestimonialItem {
  id: string;
  clientCategory: string;
  industry: string;
  location: string;
  quote: string;
  impactMetric: string;
  rating: number;
  date: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface TechItem {
  name: string;
  category: 'Frontend' | 'Backend' | 'Database' | 'Tools & SEO';
  businessValue: string;
  badgeColor: string;
}

export interface InquiryFormData {
  fullName: string;
  businessName: string;
  phone: string;
  email: string;
  industry: string;
  serviceNeeded: string;
  estimatedBudget: string;
  projectDetails: string;
  preferredContact: 'WhatsApp' | 'Call' | 'Email';
}

export interface EstimatorState {
  industry: IndustryCategory;
  pageCount: number;
  features: string[];
  includeSEO: boolean;
  includeGoogleBusiness: boolean;
  rushDelivery: boolean;
}
