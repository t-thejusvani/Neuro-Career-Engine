import React from 'react';

const NeuryLogo: React.FC = () => {
  return (
    <div className="flex items-center space-x-2">
      <div className="relative w-8 h-8 flex items-center justify-center">
        {/* Abstract Neuron Icon */}
        <svg viewBox="0 0 40 40" className="w-full h-full text-neuron-primary" fill="none" xmlns="http://www.w3.org/2000/svg">
           <circle cx="20" cy="20" r="18" className="stroke-current opacity-20" strokeWidth="2" />
           <circle cx="20" cy="20" r="10" className="fill-current" />
           <path d="M20 10V4M20 36V30M30 20H36M4 20H10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
           <path d="M27 13L31 9M9 31L13 27M27 27L31 31M9 9L13 13" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </div>
      <div className="flex flex-col">
        <span className="text-xl font-bold text-white tracking-tight leading-none">Neury.</span>
        <span className="text-[0.6rem] font-mono text-slate-400 tracking-widest uppercase leading-none">Career Engine</span>
      </div>
    </div>
  );
};

export default NeuryLogo;