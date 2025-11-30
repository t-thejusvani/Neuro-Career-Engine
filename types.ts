
// User Input Types

export interface Psychometrics {
  socialBattery: string; 
  conflictStyle: string; 
  workMotivation: string; 
  flowState: string; 
  problemSolving: string; 
  riskTolerance: string;
  leadershipStyle: string; 
  stressResponse: string; 
  detailOrientation: string;
  binaryPreferences: string[];
  feedbackPreference?: string; // NEW
  noveltyPreference?: string; // NEW
  structurePreference?: string; // NEW
}

export interface UserProfile {
  name: string;
  country: string;
  city: string;
  studyLocations: string[];
  currentEducation: string;
  currentRole?: string;
  careerGoal?: 'pivot' | 'grow' | 'start';
  learningPreference: 'degree' | 'certification' | 'self-taught' | 'bootcamp';
  skills: string[];
  interests: string[];
  psychometrics: Psychometrics;
  workStyle: 'remote' | 'hybrid' | 'onsite' | 'any';
  dreamProject: string;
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
  topCompanies: string[]; // NEW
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
  riasecCode: string;
  workEnvironmentAnalysis: string;
  recommendedCareers: CareerPath[];
  educationRecommendations: University[];
  actionPlan: ActionPlan;
}

export enum AppState {
  WELCOME = 'WELCOME',
  WIZARD = 'WIZARD',
  ANALYZING = 'ANALYZING',
  RESULTS = 'RESULTS',
  ERROR = 'ERROR'
}
