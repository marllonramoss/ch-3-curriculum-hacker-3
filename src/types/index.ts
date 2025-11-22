export interface OptimizedResume {
  name: string;
  title: string;
  contact: {
    email: string;
    phone: string;
    linkedin?: string;
    location?: string;
  };
  summary: string;
  experience: Array<{
    company: string;
    position: string;
    period: string;
    description: string;
    achievements?: string[];
  }>;
  education: Array<{
    institution: string;
    degree: string;
    period: string;
  }>;
  skills: string[];
  languages?: string[];
  certifications?: string[];
}

export interface AnalysisResult {
  optimizedResume: OptimizedResume | string;
  score: number;
  originalScore: number;
  improvement: number;
  scoreAnalysis: string;
  keywords: Array<{ word: string; present: boolean }>;
  suggestions: string[];
}

export interface ResumeAnalysisState {
  resume: File | null;
  jobDescription: string;
  isProcessing: boolean;
  currentStatus: string;
  progress: number;
}

export interface ScoreAnimationState {
  animatedScore: number;
  animatedOriginalScore: number;
}

export interface ImprovementItem {
  improvement: string;
  relation: string;
}

