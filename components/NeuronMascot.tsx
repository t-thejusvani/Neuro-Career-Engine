import React from 'react';

interface Props {
  className?: string;
}

const NeuronMascot: React.FC<Props> = ({ className = "w-32 h-32" }) => {
  return (
    <svg viewBox="0 0 200 200" className={className} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="neuronBodyGrad" x1="20%" y1="20%" x2="80%" y2="80%">
          <stop offset="0%" stopColor="#7dd3fc" /> {/* Light Sky Blue */}
          <stop offset="100%" stopColor="#0284c7" /> {/* Darker Blue */}
        </linearGradient>
        <radialGradient id="eyeShine" cx="30%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Animated Group for Floating Effect */}
      <g className="animate-bounce-slight origin-center">
        
        {/* Dendrites (Hair/Spikes) - Swaying Animation */}
        <g stroke="#38bdf8" strokeWidth="6" fill="none" strokeLinecap="round" className="opacity-80 animate-sway origin-bottom">
          <path d="M100 30 Q 110 10 130 15" />
          <path d="M100 30 Q 90 10 70 15" />
          <path d="M40 80 Q 10 70 20 50" />
          <path d="M160 80 Q 190 70 180 50" />
          <path d="M50 150 Q 30 180 50 190" />
          <path d="M150 150 Q 170 180 150 190" />
        </g>

        {/* Main Body */}
        <circle cx="100" cy="100" r="65" fill="url(#neuronBodyGrad)" filter="url(#glow)" />

        {/* Shine Highlight */}
        <ellipse cx="75" cy="65" rx="25" ry="12" fill="white" opacity="0.4" transform="rotate(-20 75 65)" />

        {/* Glasses Frame */}
        <g stroke="#1e293b" strokeWidth="8" fill="none">
          {/* Left Lens Frame */}
          <circle cx="70" cy="100" r="28" fill="rgba(255,255,255,0.2)" />
          {/* Right Lens Frame */}
          <circle cx="130" cy="100" r="28" fill="rgba(255,255,255,0.2)" />
          {/* Bridge */}
          <path d="M98 100 L 102 100" strokeWidth="6" /> 
        </g>
        
        {/* Glasses Arms (Temples) */}
        <path d="M42 100 L 20 95" stroke="#1e293b" strokeWidth="6" fill="none" />
        <path d="M158 100 L 180 95" stroke="#1e293b" strokeWidth="6" fill="none" />

        {/* EYES (Huge & Cute) - Blinking Animation */}
        {/* We group eyes and scaleY to simulate blink */}
        <g className="animate-blink origin-[100px_100px]">
          {/* Left Eye */}
          <circle cx="70" cy="100" r="20" fill="white" />
          <circle cx="70" cy="100" r="14" fill="#0f172a" />
          <circle cx="75" cy="96" r="5" fill="white" /> {/* Shine */}
          
          {/* Right Eye */}
          <circle cx="130" cy="100" r="20" fill="white" />
          <circle cx="130" cy="100" r="14" fill="#0f172a" />
          <circle cx="135" cy="96" r="5" fill="white" /> {/* Shine */}
        </g>

        {/* Mouth (Cute Smile) */}
        <path d="M92 135 Q 100 142 108 135" stroke="#1e293b" strokeWidth="4" fill="none" strokeLinecap="round" />
        
        {/* Cheeks */}
        <circle cx="55" cy="120" r="6" fill="#f472b6" opacity="0.6" />
        <circle cx="145" cy="120" r="6" fill="#f472b6" opacity="0.6" />

      </g>
    </svg>
  );
};

export default NeuronMascot;