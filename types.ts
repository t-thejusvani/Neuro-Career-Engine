// User Input Types
export interface UserProfile {
  name: string;
  location: string;
  currentRole: string;
  educationLevel: string;
  bio: string; // Free text self-description
  skills: string[];
  interests: string[];
  workStyle: 'remote' | 'hybrid' | 'onsite' | 'any';
  riskTolerance: 'low' | 'moderate' | 'high';
  leadershipPreference: 'individual' | 'team_lead' | 'executive';
}

// AI Response Types
export interface PersonalityTrait {
  name: string;
  score: number; // 0-100
  description: string;
}

export interface CareerPath {
  title: string;
  matchPercentage: number;
  reason: string;
  requiredSkills: string[];
  salaryRange: string;
  growthOutlook: string;
  roadmap: string[];
}

export interface University {
  name: string;
  program: string;
  location: string;
  type: string; // "Online" | "Campus" | "Hybrid"
  difficulty: string;
}

export interface ActionPlan {
  day30: string[];
  day60: string[];
  day90: string[];
}

export interface AnalysisResult {
  psychologicalSummary: string;
  bigFive: PersonalityTrait[];
  riasecCode: string; // e.g. "ENT"
  workEnvironmentAnalysis: string;
  recommendedCareers: CareerPath[];
  educationRecommendations: University[];
  actionPlan: ActionPlan;
}

export enum AppState {
  WELCOME = 'WELCOME',
  INPUT_PROFILE = 'INPUT_PROFILE',
  INPUT_PSYCH = 'INPUT_PSYCH',
  INPUT_PREFS = 'INPUT_PREFS',
  ANALYZING = 'ANALYZING',
  RESULTS = 'RESULTS',
  ERROR = 'ERROR'
}