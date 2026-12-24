export interface AnalysisResult {
  id: string;
  timestamp: number;
  fileName?: string;
  summary: string;
  strengths: string[];
  weaknesses: string[];
  matchScore: number;
  breakdown: {
    skills: number;
    formatting: number;
    experience: number;
  };
  missingKeywords: string[];
  suggestedSkills: { name: string; type: string }[];
  projectIdeas: { title: string; description: string }[];
  recommendedCourses: { title: string; platform: string; reason: string }[];
  jobTitles: string[];
  marketFit?: {
    jobDemand: { skill: string; demandLevel: number; trend: string }[];
    industryRelevance: { industry: string; score: number }[];
    careerPaths: { title: string; alignment: number; description: string }[];
    skillGap: { skill: string; current: number; required: number }[];
  };
}

export interface CareerRecommendation {
  id: string;
  title: string;
  company: string;
  location: string;
  description: string;
  type: 'Full-time' | 'Internship';
  link: string;
  matchScore: number;
  tags: string[];
}

export interface CompanyRecommendation {
  id: string;
  name: string;
  logo: string;
  hiringStatus: 'Hiring' | 'Not Hiring';
  matchPercentage: number;
  whyRecommended: string;
  industry: string;
}

export type ResumeTemplateId = 'professional' | 'modern' | 'minimal' | 'creative';

export interface ResumeTemplate {
  id: ResumeTemplateId;
  name: string;
  category: 'Professional' | 'Creative' | 'ATS-friendly' | 'Minimal';
  preview: string;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  salary: string;
  description: string;
  skills: string[];
  logo: string;
  postedAt: string;
}

export interface UserAccount {
  id: string;
  email: string;
  password?: string;
}

export type ViewState = 'dashboard' | 'analyzer' | 'history' | 'profile' | 'market-fit' | 'builder' | 'jobs' | 'companies';

export interface ResumeData {
  name: string;
  location: string;
  email: string;
  phone: string;
  summary: string;
  education: {
    degree: string;
    institution: string;
    year: string;
    grade: string;
  }[];
  skills: string[];
  projects: {
    name: string;
    tech: string;
    description: string[];
  }[];
  experience: {
    company: string;
    role: string;
    duration: string;
    points: string[];
  }[];
  achievements: string[];
}
