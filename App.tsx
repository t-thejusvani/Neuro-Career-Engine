import React, { useState } from 'react';
import { AppState, UserProfile, AnalysisResult } from './types';
import { analyzeCareerPath } from './services/geminiService';
import InputWizard from './components/InputWizard';
import AnalysisResults from './components/AnalysisResults';
import { Brain, Loader2, Sparkles, ArrowRight } from 'lucide-react';
import NeuronMascot from './components/NeuronMascot';
import NeuryLogo from './components/NeuryLogo';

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
          <div className="flex flex-col items-center justify-center min-h-[80vh] p-6 text-center animate-fade-in-up max-w-md mx-auto md:max-w-2xl">
            
            {/* Logo / Mascot Area */}
            <div className="relative mb-12 mt-8">
              <div className="relative z-10 hover:scale-110 transition-transform duration-500 cursor-pointer">
                 <div className="absolute inset-0 bg-blue-500/30 blur-[60px] rounded-full animate-pulse"></div>
                 {/* Animated Mascot */}
                 <NeuronMascot className="w-48 h-48 md:w-56 md:h-56 drop-shadow-2xl" />
              </div>
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-white text-neuron-dark px-4 py-1 rounded-full font-bold text-xs tracking-widest shadow-lg whitespace-nowrap z-20 border border-slate-200">
                AI POWERED
              </div>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-white tracking-tight mb-4 drop-shadow-lg">
              Neury.
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed max-w-lg mx-auto">
              Your personal AI career companion. <br className="hidden md:block" />
              Decode your psychology, find your purpose.
            </p>

            <button 
              onClick={() => setAppState(AppState.WIZARD)}
              className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-neuron-primary font-lg rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-neuron-primary hover:bg-sky-400 hover:scale-105 active:scale-95 w-full md:w-auto shadow-[0_0_30px_rgba(14,165,233,0.5)]"
            >
              <span className="mr-2">Start Journey</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <p className="mt-8 text-xs text-slate-500 uppercase tracking-widest font-medium">
              Over 1 Million Paths Analyzed
            </p>
          </div>
        );

      case AppState.WIZARD:
        return (
          <div className="w-full max-w-3xl mx-auto pt-4 md:pt-10 px-4">
            <InputWizard onSubmit={startAnalysis} />
          </div>
        );

      case AppState.ANALYZING:
        return (
          <div className="flex flex-col items-center justify-center h-[80vh] space-y-8 px-6 text-center">
            <div className="relative">
               <Loader2 className="w-20 h-20 text-neuron-primary animate-spin" />
               <Sparkles className="w-8 h-8 text-neuron-secondary absolute -top-2 -right-2 animate-bounce-slight" />
            </div>
            <div className="space-y-3">
              <h2 className="text-3xl font-bold text-white">Neury is thinking...</h2>
              <p className="text-slate-400 animate-pulse">Synthesizing psychometrics with global market data.</p>
            </div>
          </div>
        );

      case AppState.RESULTS:
        return result ? <AnalysisResults data={result} onReset={() => setAppState(AppState.WELCOME)} /> : null;

      case AppState.ERROR:
        return (
          <div className="text-center pt-20 px-4">
            <div className="inline-block p-6 bg-red-500/10 rounded-full mb-6">
               <Brain className="w-12 h-12 text-red-500" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Connection Interrupted</h2>
            <p className="text-slate-400 mb-8 max-w-xs mx-auto">Neury encountered an issue processing your neural map. Please check your connection.</p>
            <button 
              onClick={() => setAppState(AppState.WELCOME)}
              className="px-8 py-3 bg-slate-800 text-white rounded-full hover:bg-slate-700 font-medium"
            >
              Try Again
            </button>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-neuron-dark text-slate-200 font-sans selection:bg-neuron-primary/30 pb- safe-bottom">
      {/* Background Effects */}
      <div className="fixed inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 pointer-events-none"></div>
      <div className="fixed inset-0 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 pointer-events-none -z-10"></div>
      
      {/* Top Nav with Logo */}
      <div className="absolute top-0 left-0 w-full p-6 flex justify-between items-center z-10 pointer-events-none">
         <div className="pointer-events-auto">
            <NeuryLogo />
         </div>
      </div>

      {renderContent()}
    </div>
  );
};

export default App;