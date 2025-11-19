import React from 'react';
import { AnalysisResult, CareerPath } from '../types';
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, Tooltip, Cell
} from 'recharts';
import { 
  Briefcase, GraduationCap, MapPin, TrendingUp, 
  CheckCircle, Target, BrainCircuit, ArrowRight, Layers 
} from 'lucide-react';

interface Props {
  data: AnalysisResult;
  onReset: () => void;
}

const AnalysisResults: React.FC<Props> = ({ data, onReset }) => {
  
  return (
    <div className="max-w-6xl mx-auto p-6 space-y-12 animate-fade-in">
      
      {/* Header Section */}
      <header className="text-center space-y-4 mb-12">
        <div className="inline-flex items-center justify-center p-2 bg-neuron-primary/10 rounded-full text-neuron-primary mb-4">
          <BrainCircuit className="w-6 h-6 mr-2" />
          <span className="font-mono font-bold tracking-widest uppercase text-sm">Analysis Complete</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
          Your Neuro-Career Blueprint
        </h1>
        <p className="text-slate-400 max-w-3xl mx-auto text-lg leading-relaxed">
          {data.psychologicalSummary}
        </p>
      </header>

      {/* Personality & Traits Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Radar Chart - Big Five */}
        <div className="bg-neuron-card border border-slate-700 rounded-2xl p-6 shadow-xl">
          <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
            <Layers className="w-5 h-5 mr-2 text-neuron-secondary" />
            Psychometric Profile (Big 5)
          </h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data.bigFive}>
                <PolarGrid stroke="#334155" />
                <PolarAngleAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar
                  name="Score"
                  dataKey="score"
                  stroke="#6366f1"
                  strokeWidth={3}
                  fill="#6366f1"
                  fillOpacity={0.3}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
             {data.bigFive.slice(0,4).map((trait, i) => (
                <div key={i} className="text-xs text-slate-400">
                  <strong className="text-neuron-secondary">{trait.name}:</strong> {trait.description}
                </div>
             ))}
          </div>
        </div>

        {/* Work Style & RIASEC */}
        <div className="bg-neuron-card border border-slate-700 rounded-2xl p-6 shadow-xl flex flex-col justify-between">
           <div>
            <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
              <Target className="w-5 h-5 mr-2 text-neuron-accent" />
              Work Persona
            </h3>
            <div className="mb-6">
              <span className="text-slate-400 text-sm uppercase tracking-wider">Holland Code (RIASEC)</span>
              <div className="text-5xl font-mono font-bold text-transparent bg-clip-text bg-gradient-to-r from-neuron-accent to-neuron-primary mt-2">
                {data.riasecCode}
              </div>
            </div>
            <div className="space-y-4">
              <div className="p-4 bg-slate-800/50 rounded-lg border-l-4 border-neuron-primary">
                <h4 className="text-slate-200 font-medium text-sm mb-1">Work Environment Analysis</h4>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {data.workEnvironmentAnalysis}
                </p>
              </div>
            </div>
           </div>
        </div>
      </div>

      {/* Top Career Matches */}
      <div className="space-y-6">
        <h2 className="text-3xl font-bold text-white flex items-center">
          <Briefcase className="w-8 h-8 mr-3 text-neuron-primary" />
          Top Recommendations
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {data.recommendedCareers.map((career, idx) => (
            <CareerCard key={idx} career={career} index={idx} />
          ))}
        </div>
      </div>

      {/* Education Recommendations */}
      <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-8">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
          <GraduationCap className="w-7 h-7 mr-3 text-purple-400" />
          Educational Pathways
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.educationRecommendations.map((edu, idx) => (
            <div key={idx} className="bg-slate-800 p-4 rounded-xl border border-slate-700 hover:border-purple-500/50 transition-colors">
              <h3 className="font-bold text-white text-lg mb-1">{edu.name}</h3>
              <p className="text-purple-400 text-sm font-medium mb-3">{edu.program}</p>
              <div className="flex items-center text-slate-400 text-xs space-x-4">
                <span className="flex items-center"><MapPin className="w-3 h-3 mr-1" /> {edu.location}</span>
                <span className="px-2 py-0.5 bg-slate-700 rounded text-slate-300">{edu.type}</span>
              </div>
              <div className="mt-3 text-xs text-slate-500">Difficulty: {edu.difficulty}</div>
            </div>
          ))}
        </div>
      </div>

      {/* 90 Day Action Plan */}
      <div className="bg-neuron-card border border-slate-700 rounded-2xl p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-neuron-secondary/5 rounded-full blur-3xl -mr-16 -mt-16"></div>
        <h2 className="text-2xl font-bold text-white mb-8 flex items-center relative z-10">
          <TrendingUp className="w-7 h-7 mr-3 text-green-400" />
          90-Day Execution Strategy
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
          <PlanColumn title="Days 1-30: Foundation" items={data.actionPlan.day30} color="border-blue-500" />
          <PlanColumn title="Days 31-60: Acceleration" items={data.actionPlan.day60} color="border-purple-500" />
          <PlanColumn title="Days 61-90: Launch" items={data.actionPlan.day90} color="border-green-500" />
        </div>
      </div>

      <div className="flex justify-center pt-12 pb-20">
        <button 
          onClick={onReset}
          className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-full font-medium transition-all border border-slate-600 flex items-center"
        >
          Start New Analysis
        </button>
      </div>

    </div>
  );
};

const CareerCard: React.FC<{ career: CareerPath; index: number }> = ({ career, index }) => {
  return (
    <div className="group bg-neuron-card border border-slate-700 hover:border-neuron-primary/50 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 flex flex-col h-full relative overflow-hidden">
       <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
          <span className="text-6xl font-bold text-white">{index + 1}</span>
       </div>
       
       <div className="mb-4">
          <div className="flex justify-between items-start mb-2">
             <h3 className="text-xl font-bold text-white pr-8 leading-tight">{career.title}</h3>
             <span className="bg-green-500/10 text-green-400 text-xs font-bold px-2 py-1 rounded-full border border-green-500/20">
               {career.matchPercentage}% Match
             </span>
          </div>
          <p className="text-slate-400 text-sm line-clamp-3 mb-4">{career.reason}</p>
       </div>

       <div className="space-y-4 flex-grow">
          <div>
            <span className="text-xs uppercase tracking-wider text-slate-500 font-semibold">Required Skills</span>
            <div className="flex flex-wrap gap-2 mt-2">
              {career.requiredSkills.slice(0, 4).map((skill, i) => (
                <span key={i} className="px-2 py-1 bg-slate-800 text-xs text-slate-300 rounded border border-slate-700">
                  {skill}
                </span>
              ))}
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-700/50">
             <div>
                <span className="text-xs text-slate-500 block">Salary Range</span>
                <span className="text-sm font-medium text-white">{career.salaryRange}</span>
             </div>
             <div>
                <span className="text-xs text-slate-500 block">Outlook</span>
                <span className="text-sm font-medium text-white">{career.growthOutlook}</span>
             </div>
          </div>
       </div>
    </div>
  );
};

const PlanColumn: React.FC<{ title: string; items: string[]; color: string }> = ({ title, items, color }) => (
  <div className={`border-l-2 ${color} pl-6 space-y-4`}>
    <h4 className="font-bold text-white">{title}</h4>
    <ul className="space-y-3">
      {items.map((item, i) => (
        <li key={i} className="text-sm text-slate-400 flex items-start">
          <CheckCircle className="w-4 h-4 mr-2 mt-0.5 text-slate-600 flex-shrink-0" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  </div>
);

export default AnalysisResults;