
import React from 'react';
import { AnalysisResult, CareerPath } from '../types';
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer,
  Tooltip
} from 'recharts';
import { 
  Briefcase, GraduationCap, MapPin, TrendingUp, 
  CheckCircle, Target, BrainCircuit, Layers, ExternalLink, Building
} from 'lucide-react';

interface Props {
  data: AnalysisResult;
  onReset: () => void;
}

const AnalysisResults: React.FC<Props> = ({ data, onReset }) => {
  
  return (
    <div className="max-w-6xl mx-auto p-6 space-y-12 animate-fade-in print:p-0 print:space-y-6">
      
      {/* Header Section */}
      <header className="text-center space-y-4 mb-12 print:mb-6">
        <div className="inline-flex items-center justify-center p-2 bg-neuron-primary/10 rounded-full text-neuron-primary mb-4 print:hidden">
          <BrainCircuit className="w-6 h-6 mr-2" />
          <span className="font-mono font-bold tracking-widest uppercase text-sm">Analysis Complete</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight print:text-black">
          Your Neuro-Career Blueprint
        </h1>
        <p className="text-slate-400 max-w-3xl mx-auto text-lg leading-relaxed print:text-gray-600">
          {data.psychologicalSummary}
        </p>
      </header>

      {/* Personality & Traits Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 print:grid-cols-2 print:gap-4">
        {/* Radar Chart - Big Five */}
        <div className="bg-neuron-card border border-slate-700 rounded-2xl p-6 shadow-xl print:bg-white print:border-gray-300">
          <h3 className="text-xl font-semibold text-white mb-6 flex items-center print:text-black">
            <Layers className="w-5 h-5 mr-2 text-neuron-secondary" />
            Psychometric Profile (Big 5)
          </h3>
          <div className="h-[350px] w-full -ml-2 print:h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="65%" data={data.bigFive}>
                <PolarGrid stroke="#334155" />
                <PolarAngleAxis 
                    dataKey="name" 
                    tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 500 }} 
                />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar
                  name="Score"
                  dataKey="score"
                  stroke="#6366f1"
                  strokeWidth={3}
                  fill="#6366f1"
                  fillOpacity={0.3}
                />
                <Tooltip 
                  cursor={false}
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="bg-slate-900/95 backdrop-blur border border-slate-700 p-4 rounded-xl shadow-2xl max-w-[200px]">
                          <h4 className="text-white font-bold text-sm mb-1">{data.name}</h4>
                          <div className="text-neuron-primary font-mono text-xl font-bold mb-2">
                            {data.score}/100
                          </div>
                          <p className="text-xs text-slate-400 leading-snug">
                            {data.description}
                          </p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
             {data.bigFive.slice(0,4).map((trait, i) => (
                <div key={i} className="text-xs text-slate-400 flex items-start print:text-gray-600">
                   <div className="w-2 h-2 rounded-full bg-neuron-secondary mt-1 mr-2 flex-shrink-0"></div>
                   <span><strong className="text-slate-200 print:text-black">{trait.name}:</strong> {trait.description}</span>
                </div>
             ))}
          </div>
        </div>

        {/* Work Style & RIASEC */}
        <div className="bg-neuron-card border border-slate-700 rounded-2xl p-6 shadow-xl flex flex-col justify-between print:bg-white print:border-gray-300">
           <div>
            <h3 className="text-xl font-semibold text-white mb-4 flex items-center print:text-black">
              <Target className="w-5 h-5 mr-2 text-neuron-accent" />
              Work Persona
            </h3>
            <div className="mb-6 p-6 bg-slate-800/50 rounded-2xl border border-slate-700/50 text-center print:bg-gray-100 print:border-gray-200">
              <span className="text-slate-400 text-xs uppercase tracking-widest font-bold print:text-gray-500">Holland Code (RIASEC)</span>
              <div className="text-6xl font-mono font-black text-transparent bg-clip-text bg-gradient-to-br from-neuron-accent to-blue-500 mt-2 tracking-tight print:text-blue-600">
                {data.riasecCode}
              </div>
            </div>
            <div className="space-y-4">
              <div className="p-5 bg-slate-800/30 rounded-xl border-l-4 border-neuron-primary print:bg-gray-50 print:border-blue-500">
                <h4 className="text-white font-medium text-sm mb-2 flex items-center print:text-black">
                    <Briefcase className="w-4 h-4 mr-2 opacity-70" />
                    Work Environment Analysis
                </h4>
                <p className="text-slate-400 text-sm leading-relaxed print:text-gray-600">
                  {data.workEnvironmentAnalysis}
                </p>
              </div>
            </div>
           </div>
        </div>
      </div>

      {/* Top Career Matches */}
      <div className="space-y-6 page-break-before">
        <h2 className="text-3xl font-bold text-white flex items-center print:text-black">
          <Briefcase className="w-8 h-8 mr-3 text-neuron-primary" />
          Top Recommendations
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 print:grid-cols-2">
          {data.recommendedCareers.map((career, idx) => (
            <CareerCard key={idx} career={career} index={idx} />
          ))}
        </div>
      </div>

      {/* Education Recommendations */}
      <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-8 print:bg-white print:border-gray-300">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center print:text-black">
          <GraduationCap className="w-7 h-7 mr-3 text-purple-400" />
          Educational Pathways
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 print:grid-cols-3">
          {data.educationRecommendations.map((edu, idx) => {
            const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(edu.name + " " + edu.program + " admission dates")}`;
            return (
            <a 
              key={idx} 
              href={searchUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="block bg-slate-800 p-4 rounded-xl border border-slate-700 hover:border-purple-500 hover:bg-slate-750 transition-all group print:bg-gray-50 print:border-gray-200"
            >
              <div className="flex justify-between items-start">
                 <h3 className="font-bold text-white text-lg mb-1 print:text-black group-hover:text-purple-400 transition-colors">{edu.name}</h3>
                 <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-purple-400" />
              </div>
              <p className="text-purple-400 text-sm font-medium mb-3 print:text-purple-600">{edu.program}</p>
              <div className="flex items-center text-slate-400 text-xs space-x-4 print:text-gray-600">
                <span className="flex items-center"><MapPin className="w-3 h-3 mr-1" /> {edu.location}</span>
                <span className="px-2 py-0.5 bg-slate-700 rounded text-slate-300 print:bg-gray-200 print:text-black">{edu.type}</span>
              </div>
              <div className="mt-3 text-xs text-slate-500 print:text-gray-500">Difficulty: {edu.difficulty}</div>
            </a>
          )})}
        </div>
      </div>

      {/* 90 Day Action Plan */}
      <div className="bg-neuron-card border border-slate-700 rounded-2xl p-8 relative overflow-hidden print:bg-white print:border-gray-300 print:break-inside-avoid">
        <div className="absolute top-0 right-0 w-64 h-64 bg-neuron-secondary/5 rounded-full blur-3xl -mr-16 -mt-16 print:hidden"></div>
        <h2 className="text-2xl font-bold text-white mb-8 flex items-center relative z-10 print:text-black">
          <TrendingUp className="w-7 h-7 mr-3 text-green-400" />
          90-Day Execution Strategy
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
          <PlanColumn title="Days 1-30: Foundation" items={data.actionPlan.day30} color="border-blue-500" />
          <PlanColumn title="Days 31-60: Acceleration" items={data.actionPlan.day60} color="border-purple-500" />
          <PlanColumn title="Days 61-90: Launch" items={data.actionPlan.day90} color="border-green-500" />
        </div>
      </div>

      <div className="flex justify-center pt-12 pb-20 space-x-4 no-print">
        <button 
          onClick={onReset}
          className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-full font-medium transition-all border border-slate-600 flex items-center group"
        >
          <span>Start New Analysis</span>
          <BrainCircuit className="w-5 h-5 ml-2 text-slate-400 group-hover:text-white transition-colors" />
        </button>
      </div>

    </div>
  );
};

const CareerCard: React.FC<{ career: CareerPath; index: number }> = ({ career, index }) => {
  return (
    <div className="group bg-neuron-card border border-slate-700 hover:border-neuron-primary/50 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 flex flex-col h-full relative overflow-hidden print:bg-white print:border-gray-300 print:break-inside-avoid">
       <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity print:opacity-5">
          <span className="text-6xl font-bold text-white print:text-black">{index + 1}</span>
       </div>
       
       <div className="mb-4">
          <div className="flex justify-between items-start mb-2">
             <h3 className="text-xl font-bold text-white pr-8 leading-tight print:text-black">{career.title}</h3>
             <span className="bg-green-500/10 text-green-400 text-xs font-bold px-2 py-1 rounded-full border border-green-500/20 print:border-green-600 print:text-green-700">
               {career.matchPercentage}% Match
             </span>
          </div>
          <p className="text-slate-400 text-sm line-clamp-3 mb-4 print:text-gray-600">{career.reason}</p>
       </div>

       <div className="space-y-4 flex-grow">
          <div>
            <span className="text-xs uppercase tracking-wider text-slate-500 font-semibold print:text-gray-500">Required Skills</span>
            <div className="flex flex-wrap gap-2 mt-2">
              {career.requiredSkills.slice(0, 4).map((skill, i) => (
                <span key={i} className="px-2 py-1 bg-slate-800 text-xs text-slate-300 rounded border border-slate-700 print:bg-gray-100 print:text-black print:border-gray-300">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Top Companies Section */}
          {career.topCompanies && career.topCompanies.length > 0 && (
             <div>
               <span className="text-xs uppercase tracking-wider text-slate-500 font-semibold print:text-gray-500 flex items-center">
                  <Building className="w-3 h-3 mr-1" /> Top Employers
               </span>
               <div className="flex flex-wrap gap-2 mt-2">
                 {career.topCompanies.slice(0, 3).map((company, i) => (
                   <span key={i} className="text-xs text-sky-300 print:text-blue-700">
                     {company}{i < (career.topCompanies.length < 3 ? career.topCompanies.length : 3) - 1 ? ', ' : ''}
                   </span>
                 ))}
               </div>
             </div>
          )}
          
          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-700/50 print:border-gray-200">
             <div>
                <span className="text-xs text-slate-500 block">Salary Range</span>
                <span className="text-sm font-medium text-white print:text-black">{career.salaryRange}</span>
             </div>
             <div>
                <span className="text-xs text-slate-500 block">Outlook</span>
                <span className="text-sm font-medium text-white print:text-black">{career.growthOutlook}</span>
             </div>
          </div>
       </div>
    </div>
  );
};

const PlanColumn: React.FC<{ title: string; items: string[]; color: string }> = ({ title, items, color }) => (
  <div className={`border-l-2 ${color} pl-6 space-y-4`}>
    <h4 className="font-bold text-white print:text-black">{title}</h4>
    <ul className="space-y-3">
      {items.map((item, i) => (
        <li key={i} className="text-sm text-slate-400 flex items-start print:text-gray-700">
          <CheckCircle className="w-4 h-4 mr-2 mt-0.5 text-slate-600 flex-shrink-0 print:text-black" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  </div>
);

export default AnalysisResults;
