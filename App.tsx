import React, { useState } from 'react';
import { AppState, UserProfile, AnalysisResult } from './types';
import { analyzeCareerPath } from './services/geminiService';
import InputWizard from './components/InputWizard';
import AnalysisResults from './components/AnalysisResults';
import { BrainCircuit, Loader2 } from 'lucide-react';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.WELCOME);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const startAnalysis = async (profile: UserProfile) => {
    setAppState(AppState.ANALYZING);
    try {
      const data = await analyzeCareerPath(profile);
      setResult(data);
      setAppState(AppState.RESULTS);
    } catch (error) {
      console.error(error);
      setAppState(AppState.ERROR);
    }
  };

  const renderContent = () => {
    switch (appState) {
      case AppState.WELCOME:
        return (
          <div className="text-center space-y-8 max-w-2xl mx-auto animate-fade-in mt-20">
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-neuron-primary blur-3xl opacity-20 rounded-full"></div>
              <BrainCircuit className="w-24 h-24 text-neuron-primary relative z-10 mx-auto animate-pulse-slow" />
            </div>
            <h1 className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400 tracking-tighter">
              NEURON
              <span className="block text-2xl font-normal text-neuron-primary font-mono tracking-widest mt-2">CAREER ENGINE</span>
            </h1>
            <p className="text-xl text-slate-400 leading-relaxed">
              The advanced AI system that decodes your personality, interests, and cognitive style to engineer your perfect career path.
            </p>
            <button 
              onClick={() => setAppState(AppState.INPUT_PROFILE)}
              className="px-10 py-4 bg-white text-slate-900 rounded-full font-bold text-lg hover:bg-slate-200 transition-transform hover:scale-105 shadow-[0_0_20px_rgba(255,255,255,0.3)]"
            >
              Initialize Engine
            </button>
          </div>
        );

      case AppState.INPUT_PROFILE:
      case AppState.INPUT_PSYCH:
      case AppState.INPUT_PREFS:
        return (
          <div className="pt-10 px-4">
            <InputWizard onSubmit={startAnalysis} />
          </div>
        );

      case AppState.ANALYZING:
        return (
          <div className="flex flex-col items-center justify-center h-[60vh] space-y-6">
            <Loader2 className="w-16 h-16 text-neuron-primary animate-spin" />
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-bold text-white">Processing Neural Data</h2>
              <p className="text-slate-400 animate-pulse">Analyzing Big Five traits...</p>
              <p className="text-slate-400 animate-pulse delay-75">Mapping cognitive patterns...</p>
              <p className="text-slate-400 animate-pulse delay-150">Matching global career databases...</p>
            </div>
          </div>
        );

      case AppState.RESULTS:
        return result ? <AnalysisResults data={result} onReset={() => setAppState(AppState.WELCOME)} /> : null;

      case AppState.ERROR:
        return (
          <div className="text-center pt-20 px-4">
            <div className="inline-block p-4 bg-red-500/10 rounded-full mb-4">
               <BrainCircuit className="w-12 h-12 text-red-500" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">System Malfunction</h2>
            <p className="text-slate-400 mb-8">The neural link was interrupted. Please try again.</p>
            <button 
              onClick={() => setAppState(AppState.WELCOME)}
              className="px-6 py-3 bg-slate-800 text-white rounded-lg hover:bg-slate-700"
            >
              Reboot System
            </button>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-neuron-dark text-slate-200 font-sans selection:bg-neuron-primary/30 pb-12">
      {/* Background Grid Effect */}
      <div className="fixed inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 pointer-events-none"></div>
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none opacity-20"></div>
      
      {renderContent()}
    </div>
  );
};

export default App;