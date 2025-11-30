
import React, { useState, useRef, useEffect } from 'react';
import { UserProfile, Psychometrics } from '../types';
import { ChevronRight, ArrowLeft, Check, Plus, X, AlertCircle } from 'lucide-react';
import NeuronMascot from './NeuronMascot';

interface Props {
  onSubmit: (profile: UserProfile) => void;
}

// Step Type Definition
type Step = {
  id: string;
  title: string;
  question: string;
  type: 'intro' | 'text' | 'choice' | 'tags';
  field?: string;
  placeholder?: string;
  options?: string[];
  suggestions?: string[];
  limit?: number;
  condition?: (profile: UserProfile) => boolean;
};

// Defined OUTSIDE the component to ensure referential stability
const STEPS: Step[] = [
  { id: 'intro', title: 'Hello', question: "", type: 'intro' },
  { id: 'name', title: 'Identity', question: "Hi there! I'm Neury. \nTo start our journey, what should I call you?", type: 'text', field: 'name', placeholder: 'Your Name' },
  
  // SPLIT LOCATION STEPS
  { 
    id: 'country', 
    title: 'Base', 
    question: "Nice to meet you. Which country are you currently based in?", 
    type: 'choice', 
    field: 'country', 
    options: ["India", "USA", "UK", "Canada", "Germany", "Australia", "UAE", "Singapore"] 
  },
  { 
    id: 'city', 
    title: 'Base', 
    question: "And which city in that country?", 
    type: 'text', 
    field: 'city', 
    placeholder: 'e.g. Mumbai, New York, London' 
  },

  { id: 'education', title: 'Status', question: "Where are you in your professional or educational journey?", type: 'choice', field: 'currentEducation', options: [
    "Grade 10 (Secondary)", "Grade 11 (Junior)", "Grade 12 (Senior)", 
    "Undergraduate Student", "Graduate Student", 
    "Working Professional", "Career Break / Looking"
  ]},
  
  // CONDITIONAL: Only for Working Professionals
  { 
    id: 'current_role', 
    title: 'Role', 
    question: "What is your current (or most recent) job title?", 
    type: 'text', 
    field: 'currentRole', 
    placeholder: 'e.g. Marketing Manager',
    condition: (p) => p.currentEducation === "Working Professional" || p.currentEducation === "Career Break / Looking"
  },
  { 
    id: 'career_goal', 
    title: 'Goal', 
    question: "What's your primary goal right now?", 
    type: 'choice', 
    field: 'careerGoal', 
    options: ["Pivot to a completely new field", "Grow in my current field", "Start my own business"],
    condition: (p) => p.currentEducation === "Working Professional" || p.currentEducation === "Career Break / Looking"
  },

  // LEARNING PREFERENCE
  { 
    id: 'learning_pref', 
    title: 'Learning', 
    question: "How do you prefer to gain new skills or credentials?", 
    type: 'choice', 
    field: 'learningPreference', 
    options: [
      "Full University Degree (Bachelors/Masters)", 
      "Professional Certifications (Online/Offline)", 
      "Intensive Bootcamps", 
      "Self-Taught (Books, Projects, Videos)"
    ]
  },

  // CONDITIONAL: Study Destination
  { 
    id: 'study_loc', 
    title: 'Destinations', 
    question: "Where would you be willing to study or work? (Pick up to 3)", 
    type: 'tags', 
    field: 'studyLocations', 
    limit: 3, 
    suggestions: ["My Current City", "India", "USA", "UK", "Canada", "Germany", "Australia", "Remote"],
    condition: (p) => p.learningPreference === 'degree' || ['Grade 10 (Secondary)', 'Grade 11 (Junior)', 'Grade 12 (Senior)', 'Undergraduate Student'].includes(p.currentEducation)
  },

  { id: 'skills', title: 'Skills', question: "What are you naturally good at? (Add at least 3)", type: 'tags', field: 'skills', limit: 10, suggestions: ["Logic", "Writing", "Design", "Math", "Empathy", "Coding", "Public Speaking", "Analysis"] },
  { id: 'interests', title: 'Passions', question: "What topics make you lose track of time? (Add at least 3)", type: 'tags', field: 'interests', limit: 10, suggestions: ["Psychology", "Tech", "Art", "Finance", "Gaming", "Nature", "Space", "Music"] },
  
  // NEW "THIS OR THAT" SECTION (Binary Choices)
  { id: 'bin_1', title: 'This/That', question: "Which feels more like you?", type: 'choice', field: 'psychometrics.binaryPreferences', options: ["Big Picture Vision", "Detailed Execution"] },
  { id: 'bin_2', title: 'This/That', question: "How do you make big decisions?", type: 'choice', field: 'psychometrics.binaryPreferences', options: ["Logic & Data", "Gut & Intuition"] },
  { id: 'bin_3', title: 'This/That', question: "In a team, you prefer...", type: 'choice', field: 'psychometrics.binaryPreferences', options: ["Leading the Pack", "Supporting the Team"] },
  { id: 'bin_4', title: 'This/That', question: "Your ideal environment is...", type: 'choice', field: 'psychometrics.binaryPreferences', options: ["Fast-Paced & Dynamic", "Calm & Organized"] },

  // Deep Psychometrics
  { id: 'psy_flow', title: 'Flow', question: "Which activity feels like 'play' to you but looks like 'work' to others?", type: 'choice', field: 'psychometrics.flowState', options: [
    "Solving complex puzzles/bugs", 
    "Creating visual art/design", 
    "Helping someone through a crisis", 
    "Organizing messy systems",
    "Debating ideas and strategy",
    "Building things with my hands"
  ]},
  { id: 'psy_energy', title: 'Energy', question: "After a long, busy week, how do you best recharge?", type: 'choice', field: 'psychometrics.socialBattery', options: [
    "Total solitude (books, games, sleep)", 
    "Small group of close friends", 
    "Big social event or party", 
    "Active hobby / Sports"
  ]},
  
  // NEW DEEP QUESTIONS
  { id: 'psy_structure', title: 'Structure', question: "How do you handle a messy, undefined project?", type: 'choice', field: 'psychometrics.structurePreference', options: [
    "I love creating order from chaos",
    "I freeze; I need clear instructions",
    "I wing it and figure it out as I go",
    "I delegate the organizing part"
  ]},
  { id: 'psy_feedback', title: 'Feedback', question: "A mentor reviews your work. What do you want to hear?", type: 'choice', field: 'psychometrics.feedbackPreference', options: [
    "Brutal honesty - tear it apart",
    "The sandwich method (Positive-Critique-Positive)",
    "Just tell me what to fix, don't sugarcoat",
    "Encouragement first, then gentle guidance"
  ]},
  { id: 'psy_novelty', title: 'Routine', question: "If you find a restaurant you love, do you...", type: 'choice', field: 'psychometrics.noveltyPreference', options: [
    "Go there every time (Reliability)",
    "Keep trying new places anyway (Novelty)",
    "Go there until I'm bored, then switch",
    "Recommend it to everyone but go somewhere else"
  ]},

  { id: 'psy_lead', title: 'Leadership', question: "In a group project, what role do you naturally fall into?", type: 'choice', field: 'psychometrics.leadershipStyle', options: [
    "The Leader: Setting vision and delegating",
    "The Diplomat: Keeping peace and harmony",
    "The Specialist: Focusing on my specific task",
    "The Critic: Finding flaws to improve quality"
  ]},
  { id: 'psy_motive', title: 'Drive', question: "If you could have only one, which would you choose?", type: 'choice', field: 'psychometrics.workMotivation', options: [
    "Autonomy: Being my own boss", 
    "Mastery: Being the best at a skill", 
    "Impact: Changing people's lives", 
    "Stability: Safety and predictability",
    "Wealth: Financial freedom"
  ]},
  
  { id: 'work_style', title: 'Environment', question: "What's your ideal work setup?", type: 'choice', field: 'workStyle', options: ["Remote", "Hybrid", "Onsite", "Any"] },
  
  { id: 'dream', title: 'Vision', question: "Finally, if you had a magic wand and unlimited budget, what project would you launch?", type: 'text', field: 'dreamProject', placeholder: 'e.g. A school for astronauts...' }
];

const initialPsychometrics: Psychometrics = {
  socialBattery: '',
  conflictStyle: '',
  workMotivation: '',
  flowState: '',
  problemSolving: '',
  riskTolerance: '',
  leadershipStyle: '',
  stressResponse: '',
  detailOrientation: '',
  binaryPreferences: [],
  feedbackPreference: '',
  noveltyPreference: '',
  structurePreference: ''
};

const initialProfile: UserProfile = {
  name: '',
  country: '',
  city: '',
  studyLocations: [],
  currentEducation: '',
  currentRole: '',
  learningPreference: 'degree',
  skills: [],
  interests: [],
  psychometrics: initialPsychometrics,
  workStyle: 'hybrid',
  dreamProject: ''
};

const InputWizard: React.FC<Props> = ({ onSubmit }) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [profile, setProfile] = useState<UserProfile>(initialProfile);
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Filter steps based on conditions using stable STEPS array
  const activeSteps = STEPS.filter(step => !step.condition || step.condition(profile));
  const currentStep = activeSteps[currentStepIndex];

  // Ensure focus when step ID changes, but DO NOT clear input while typing in the same step
  useEffect(() => {
    if (currentStep && (currentStep.type === 'text' || currentStep.type === 'tags')) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
    // Reset local input value only when changing steps
    setInputValue('');
    setError(null);
  }, [currentStep?.id]); 

  const updateField = (field: string, value: any) => {
    // Handle Array push for Binary Preferences
    if (field === 'psychometrics.binaryPreferences') {
      setProfile(prev => ({
        ...prev,
        psychometrics: {
          ...prev.psychometrics,
          binaryPreferences: [...prev.psychometrics.binaryPreferences, value]
        }
      }));
      return;
    }

    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      setProfile(prev => ({
        ...prev,
        [parent]: { ...(prev as any)[parent], [child]: value }
      }));
    } else {
      setProfile(prev => ({ ...prev, [field]: value }));
    }
  };

  const getFieldValue = (field: string) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      return (profile as any)[parent][child];
    }
    return (profile as any)[field];
  };

  const handleNext = () => {
    // Basic Field Validation
    if (currentStep.type === 'text' && !getFieldValue(currentStep.field as string)) {
      setError("This field is required to continue.");
      return;
    }

    if (currentStep.type === 'tags') {
      const tags = getFieldValue(currentStep.field as string) as string[];
      // Logic for minimum tags
      const minTags = currentStep.field === 'studyLocations' ? 1 : 3;
      if (tags.length < minTags) {
        setError(`Please select at least ${minTags} options.`);
        return;
      }
    }

    if (currentStepIndex < activeSteps.length - 1) {
      setCurrentStepIndex(prev => prev + 1);
    } else {
      onSubmit(profile);
    }
  };

  const handleBack = () => {
    if (currentStepIndex > 0) setCurrentStepIndex(prev => prev - 1);
  };

  const handleOptionSelect = (value: string) => {
    updateField(currentStep.field!, value);
    setTimeout(handleNext, 250); 
  };

  const addTag = (tag: string) => {
    const field = currentStep.field as string;
    const currentTags = getFieldValue(field) as string[];
    if (currentTags.includes(tag)) return;
    if (currentStep.limit && currentTags.length >= currentStep.limit) return;
    
    updateField(field, [...currentTags, tag]);
    setInputValue('');
  };

  const removeTag = (tag: string) => {
    const field = currentStep.field as string;
    const currentTags = getFieldValue(field) as string[];
    updateField(field, currentTags.filter(t => t !== tag));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (currentStep.type === 'tags' && inputValue.trim()) {
        addTag(inputValue.trim());
      } else if (currentStep.type === 'text') {
        handleNext();
      }
    }
  };

  // Progress calculation
  const progress = ((currentStepIndex + 1) / activeSteps.length) * 100;

  if (!currentStep) return null;

  const isBinaryStep = currentStep.field === 'psychometrics.binaryPreferences';

  return (
    <div className="min-h-[80vh] md:min-h-[600px] flex flex-col max-w-2xl mx-auto relative">
      
      {/* Mobile Header / Progress */}
      <div className="fixed top-0 left-0 w-full z-50 md:absolute md:top-0 md:rounded-t-2xl no-print">
        <div className="h-1.5 bg-slate-800 w-full">
          <div className="h-full bg-neuron-primary transition-all duration-500 ease-out" style={{ width: `${progress}%` }}></div>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-grow flex flex-col justify-center p-6 pt-12 md:p-12 animate-fade-in-up">
        
        {/* Mascot / Avatar Header */}
        <div className="flex items-center mb-6 space-x-4">
          <div className="w-16 h-16 shrink-0">
             <NeuronMascot className="w-full h-full drop-shadow-lg" />
          </div>
          <div className="bg-slate-800/80 backdrop-blur-sm border border-slate-700 rounded-2xl rounded-tl-none px-5 py-3 shadow-lg max-w-[80%] relative after:content-[''] after:absolute after:top-4 after:-left-2 after:w-4 after:h-4 after:bg-slate-800/80 after:transform after:rotate-45 after:border-l after:border-b after:border-slate-700">
             <p className="text-slate-200 text-sm md:text-base leading-relaxed font-medium whitespace-pre-wrap">
               {currentStep.question || "Let's define your future."}
             </p>
          </div>
        </div>

        {error && (
          <div className="mb-4 flex items-center text-red-400 text-sm bg-red-500/10 p-3 rounded-lg border border-red-500/20">
            <AlertCircle className="w-4 h-4 mr-2" /> {error}
          </div>
        )}

        {/* Input Types */}
        <div className="w-full mt-2">
          
          {currentStep.type === 'intro' && (
             <div className="text-center space-y-6">
               <h3 className="text-2xl font-bold text-white">Welcome to your deep dive.</h3>
               <p className="text-slate-400">I'm going to ask you about your personality, work style, and dreams to build your perfect career map.</p>
               <button 
                onClick={handleNext}
                className="w-full py-4 bg-neuron-primary text-white rounded-xl font-bold shadow-lg hover:bg-sky-400 transition-all"
               >
                 Let's Begin
               </button>
             </div>
          )}

          {currentStep.type === 'text' && (
            <div className="relative group">
              <input
                ref={inputRef}
                type="text"
                value={currentStep.field ? getFieldValue(currentStep.field) : inputValue}
                onChange={(e) => {
                  if (currentStep.field) {
                    updateField(currentStep.field, e.target.value);
                  } else {
                    setInputValue(e.target.value);
                  }
                }}
                onKeyDown={handleKeyDown}
                placeholder={currentStep.placeholder}
                className="w-full bg-transparent border-b-2 border-slate-700 py-4 text-xl md:text-2xl text-white placeholder-slate-600 focus:border-neuron-primary outline-none transition-colors font-mono"
              />
              <div className="absolute right-0 top-4 text-xs text-slate-500 hidden group-focus-within:block">
                Press Enter ↵
              </div>
            </div>
          )}

          {currentStep.type === 'choice' && (
            <div className={`grid gap-3 ${isBinaryStep ? 'grid-cols-2 h-40 md:h-48' : 'grid-cols-1'}`}>
              {currentStep.options!.map((option) => (
                <button
                  key={option}
                  onClick={() => handleOptionSelect(option)}
                  className={`w-full text-left p-4 md:p-5 rounded-xl border transition-all duration-200 flex flex-col justify-center ${
                    isBinaryStep 
                      ? 'items-center text-center bg-slate-800 hover:bg-neuron-primary hover:border-neuron-primary hover:text-white border-slate-700 text-slate-300 shadow-lg'
                      : getFieldValue(currentStep.field!) === option
                        ? 'bg-neuron-primary/20 border-neuron-primary text-white shadow-lg shadow-neuron-primary/10'
                        : 'bg-slate-800/50 border-slate-700 text-slate-300 hover:bg-slate-800 hover:border-slate-600'
                  }`}
                >
                  <span className={`font-medium ${isBinaryStep ? 'text-lg md:text-xl' : 'text-base md:text-lg'}`}>
                    {option}
                  </span>
                  {!isBinaryStep && (
                    <div className="hidden"></div> // Placeholder to keep structure
                  )}
                  {!isBinaryStep && getFieldValue(currentStep.field!) === option && (
                    <Check className="w-5 h-5 text-neuron-primary absolute right-8" />
                  )}
                </button>
              ))}
            </div>
          )}

          {currentStep.type === 'tags' && (
            <div>
              <div className="flex flex-wrap gap-2 mb-4 min-h-[40px]">
                {(getFieldValue(currentStep.field!) as string[]).map((tag) => (
                  <span key={tag} onClick={() => removeTag(tag)} className="px-4 py-2 bg-neuron-primary text-white rounded-full text-sm flex items-center cursor-pointer hover:bg-red-500 transition-colors animate-fade-in">
                    {tag} <X className="w-3 h-3 ml-2" />
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-2 mb-6">
                <div className="relative flex-grow">
                    <input
                    ref={inputRef}
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Type here and click +"
                    className="w-full bg-slate-800/50 border border-slate-600 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:border-neuron-primary outline-none transition-colors"
                    />
                </div>
                <button
                    onClick={() => {
                        if(inputValue.trim()) {
                            addTag(inputValue.trim());
                            inputRef.current?.focus();
                        }
                    }}
                    disabled={!inputValue.trim()}
                    className="p-3 rounded-xl bg-slate-700 text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-neuron-primary transition-colors flex-shrink-0"
                >
                    <Plus className="w-6 h-6" />
                </button>
              </div>
              
              <div className="mt-2">
                <p className="text-xs uppercase tracking-widest text-slate-500 mb-3 font-bold">Suggestions</p>
                <div className="flex flex-wrap gap-2">
                  {currentStep.suggestions!.map(s => (
                    <button 
                      key={s} 
                      onClick={() => addTag(s)}
                      disabled={(getFieldValue(currentStep.field!) as string[]).includes(s)}
                      className="px-3 py-1.5 rounded-lg border border-slate-700 text-slate-400 text-sm hover:border-neuron-secondary hover:text-neuron-secondary disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                    >
                      + {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* Navigation Footer */}
      <div className="p-6 flex items-center justify-between md:border-t md:border-slate-800/50 no-print">
        <button 
          onClick={handleBack}
          disabled={currentStepIndex === 0}
          className={`p-3 rounded-full hover:bg-slate-800 transition-colors ${currentStepIndex === 0 ? 'opacity-0 pointer-events-none' : 'text-slate-400'}`}
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        
        {currentStep.type !== 'choice' && currentStep.type !== 'intro' && (
          <button 
            onClick={handleNext}
            className="flex items-center px-8 py-3 bg-white text-neuron-dark rounded-full font-bold shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:scale-105 transition-transform active:scale-95"
          >
            {currentStepIndex === activeSteps.length - 1 ? 'Analyze' : 'Next'} 
            <ChevronRight className="w-5 h-5 ml-2" />
          </button>
        )}
      </div>
    </div>
  );
};

export default InputWizard;
