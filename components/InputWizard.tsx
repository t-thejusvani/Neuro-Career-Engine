import React, { useState } from 'react';
import { UserProfile } from '../types';
import { ChevronRight, ChevronLeft, MapPin, User, Book, Briefcase, Zap } from 'lucide-react';

interface Props {
  onSubmit: (profile: UserProfile) => void;
}

const initialProfile: UserProfile = {
  name: '',
  location: '',
  currentRole: '',
  educationLevel: '',
  bio: '',
  skills: [],
  interests: [],
  workStyle: 'hybrid',
  riskTolerance: 'moderate',
  leadershipPreference: 'individual'
};

const steps = [
  { title: 'Identity', icon: User, desc: 'Who are you?' },
  { title: 'Core', icon: Book, desc: 'Skills & Education' },
  { title: 'Psyche', icon: Zap, desc: 'Interests & Personality' },
  { title: 'Environment', icon: Briefcase, desc: 'Preferences' }
];

const InputWizard: React.FC<Props> = ({ onSubmit }) => {
  const [step, setStep] = useState(0);
  const [profile, setProfile] = useState<UserProfile>(initialProfile);
  const [skillInput, setSkillInput] = useState('');
  const [interestInput, setInterestInput] = useState('');

  const handleNext = () => {
    if (step < steps.length - 1) setStep(s => s + 1);
    else onSubmit(profile);
  };

  const handleBack = () => {
    if (step > 0) setStep(s => s - 1);
  };

  const addTag = (field: 'skills' | 'interests', value: string) => {
    if (!value.trim()) return;
    if (profile[field].includes(value.trim())) return;
    setProfile(prev => ({ ...prev, [field]: [...prev[field], value.trim()] }));
  };

  const removeTag = (field: 'skills' | 'interests', value: string) => {
    setProfile(prev => ({ ...prev, [field]: prev[field].filter(t => t !== value) }));
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-neuron-card border border-slate-700 rounded-2xl shadow-2xl overflow-hidden flex flex-col min-h-[600px] relative">
      {/* Progress Bar */}
      <div className="h-1 w-full bg-slate-800">
        <div 
          className="h-full bg-neuron-primary transition-all duration-500" 
          style={{ width: `${((step + 1) / steps.length) * 100}%` }}
        />
      </div>

      {/* Step Header */}
      <div className="p-8 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center border border-slate-600 text-neuron-primary">
            {React.createElement(steps[step].icon, { size: 24 })}
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">{steps[step].title}</h2>
            <p className="text-slate-400 text-sm">{steps[step].desc}</p>
          </div>
        </div>
        <span className="text-slate-500 font-mono text-sm">0{step + 1} / 04</span>
      </div>

      {/* Form Content */}
      <div className="flex-grow p-8 overflow-y-auto">
        
        {step === 0 && (
          <div className="space-y-6 animate-fade-in">
            <InputGroup label="Full Name" value={profile.name} onChange={v => setProfile({...profile, name: v})} placeholder="e.g. Alex Chen" />
            <InputGroup label="Location (City, Country)" value={profile.location} onChange={v => setProfile({...profile, location: v})} placeholder="e.g. Toronto, Canada" icon={MapPin} />
            <InputGroup label="Current Role (if any)" value={profile.currentRole} onChange={v => setProfile({...profile, currentRole: v})} placeholder="e.g. Student, Marketing Analyst" />
          </div>
        )}

        {step === 1 && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <label className="block text-slate-300 text-sm font-medium mb-2">Highest Education</label>
              <select 
                value={profile.educationLevel} 
                onChange={(e) => setProfile({...profile, educationLevel: e.target.value})}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-neuron-primary outline-none transition-all appearance-none"
              >
                <option value="">Select Level</option>
                <option value="High School">High School</option>
                <option value="Associate Degree">Associate Degree</option>
                <option value="Bachelor's Degree">Bachelor's Degree</option>
                <option value="Master's Degree">Master's Degree</option>
                <option value="PhD/Doctorate">PhD/Doctorate</option>
                <option value="Self-Taught">Self-Taught</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-300 text-sm font-medium mb-2">Top Skills (Press Enter)</label>
              <div className="flex flex-wrap gap-2 mb-2">
                {profile.skills.map(skill => (
                  <span key={skill} onClick={() => removeTag('skills', skill)} className="bg-neuron-primary/20 text-neuron-primary px-3 py-1 rounded-full text-sm cursor-pointer hover:bg-red-500/20 hover:text-red-400 transition-colors">
                    {skill} &times;
                  </span>
                ))}
              </div>
              <input
                type="text"
                value={skillInput}
                onChange={e => setSkillInput(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') { addTag('skills', skillInput); setSkillInput(''); } }}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-neuron-primary outline-none"
                placeholder="e.g. Python, Public Speaking, Excel"
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <label className="block text-slate-300 text-sm font-medium mb-2">Interests & Passions (Press Enter)</label>
              <div className="flex flex-wrap gap-2 mb-2">
                {profile.interests.map(int => (
                  <span key={int} onClick={() => removeTag('interests', int)} className="bg-neuron-secondary/20 text-neuron-secondary px-3 py-1 rounded-full text-sm cursor-pointer hover:bg-red-500/20 hover:text-red-400 transition-colors">
                    {int} &times;
                  </span>
                ))}
              </div>
              <input
                type="text"
                value={interestInput}
                onChange={e => setInterestInput(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') { addTag('interests', interestInput); setInterestInput(''); } }}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-neuron-primary outline-none"
                placeholder="e.g. Gaming, Psychology, Finance"
              />
            </div>

            <div>
              <label className="block text-slate-300 text-sm font-medium mb-2">Bio / Self-Description</label>
              <textarea 
                value={profile.bio} 
                onChange={(e) => setProfile({...profile, bio: e.target.value})}
                className="w-full h-32 bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-neuron-primary outline-none resize-none"
                placeholder="Describe yourself freely. Are you introverted? Do you like solving puzzles? Do you prefer helping people or working with machines?"
              />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6 animate-fade-in">
            <RadioGroup 
              label="Preferred Work Environment"
              options={['remote', 'hybrid', 'onsite', 'any']}
              selected={profile.workStyle}
              onChange={(v) => setProfile({...profile, workStyle: v as any})}
            />
            
            <RadioGroup 
              label="Risk Tolerance"
              options={['low', 'moderate', 'high']}
              selected={profile.riskTolerance}
              onChange={(v) => setProfile({...profile, riskTolerance: v as any})}
            />

            <RadioGroup 
              label="Leadership Preference"
              options={['individual', 'team_lead', 'executive']}
              selected={profile.leadershipPreference}
              onChange={(v) => setProfile({...profile, leadershipPreference: v as any})}
            />
          </div>
        )}

      </div>

      {/* Footer Controls */}
      <div className="p-8 border-t border-slate-800 flex justify-between bg-slate-900/50">
        <button 
          onClick={handleBack} 
          disabled={step === 0}
          className={`flex items-center px-6 py-3 rounded-lg font-medium transition-all ${step === 0 ? 'opacity-0' : 'text-slate-400 hover:text-white'}`}
        >
          <ChevronLeft className="w-5 h-5 mr-2" /> Back
        </button>
        <button 
          onClick={handleNext}
          className="flex items-center px-8 py-3 bg-neuron-primary hover:bg-sky-400 text-white rounded-lg font-bold shadow-lg shadow-sky-500/20 transition-all transform hover:scale-105"
        >
          {step === steps.length - 1 ? 'Analyze' : 'Next'} <ChevronRight className="w-5 h-5 ml-2" />
        </button>
      </div>
    </div>
  );
};

const InputGroup = ({ label, value, onChange, placeholder, icon: Icon }: any) => (
  <div>
    <label className="block text-slate-300 text-sm font-medium mb-2">{label}</label>
    <div className="relative">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 pl-4 text-white focus:ring-2 focus:ring-neuron-primary outline-none transition-all placeholder-slate-600"
        placeholder={placeholder}
      />
      {Icon && <Icon className="absolute right-4 top-3.5 text-slate-500 w-5 h-5" />}
    </div>
  </div>
);

const RadioGroup = ({ label, options, selected, onChange }: any) => (
  <div>
    <label className="block text-slate-300 text-sm font-medium mb-3">{label}</label>
    <div className="grid grid-cols-2 gap-3">
      {options.map((opt: string) => (
        <button
          key={opt}
          onClick={() => onChange(opt)}
          className={`py-3 px-4 rounded-lg border text-sm font-medium capitalize transition-all ${
            selected === opt 
              ? 'bg-neuron-primary/10 border-neuron-primary text-white shadow-[0_0_15px_rgba(14,165,233,0.3)]' 
              : 'bg-slate-900 border-slate-700 text-slate-400 hover:border-slate-500'
          }`}
        >
          {opt.replace('_', ' ')}
        </button>
      ))}
    </div>
  </div>
);

export default InputWizard;