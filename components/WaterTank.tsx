import React from 'react';

interface WaterTankProps {
  level: number; // Percentage from 0 to 100
}

const Bubble: React.FC<{ delay: number; duration: number; size: number; x: number }> = ({ delay, duration, size, x }) => (
  <div
    className="absolute bottom-0 bg-blue-300/30 rounded-full animate-bubble"
    style={{
      width: `${size}px`,
      height: `${size}px`,
      left: `${x}%`,
      animationDelay: `${delay}s`,
      animationDuration: `${duration}s`,
    }}
  />
);

const bubbles = [
  { size: 5, delay: 0, duration: 5, x: 20 },
  { size: 8, delay: 1, duration: 6, x: 50 },
  { size: 4, delay: 2, duration: 4, x: 80 },
  { size: 6, delay: 3.5, duration: 7, x: 30 },
  { size: 7, delay: 5, duration: 5, x: 70 },
];

export const WaterTank: React.FC<WaterTankProps> = ({ level }) => {
  const waterHeight = `${level}%`;

  return (
    <div className="relative w-52 h-80 sm:w-60 sm:h-96">
      {/* Tank body with 3D effect */}
      <div className="relative w-full h-full rounded-[40px] bg-slate-700/60 border-2 border-slate-600 shadow-inner overflow-hidden">
        {/* Metallic sheen */}
        <div className="absolute top-0 left-1/4 w-1/2 h-full bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

        {/* Water container */}
        <div
          className="absolute bottom-0 w-full bg-blue-500/80 transition-all duration-1000 ease-in-out"
          style={{ height: waterHeight }}
        >
          {/* Water surface ellipse */}
          <div className="absolute -top-2 left-0 w-full h-4 rounded-[50%] bg-blue-400/90 shadow-inner"></div>

          {/* Wave effect */}
          <div className="absolute top-0 left-0 w-full h-4 -mt-2">
            <div className="absolute w-[200%] h-full bg-blue-500/80 rounded-[50%] animate-wave" style={{ left: '-50%' }}></div>
            <div className="absolute w-[200%] h-full bg-blue-500/50 rounded-[50%] animate-wave-delay" style={{ left: '-50%', top: '2px' }}></div>
          </div>
          
          {/* Bubbles */}
          <div className="absolute inset-0">
            {bubbles.map((b, i) => <Bubble key={i} {...b} />)}
          </div>
        </div>
      </div>
      
      {/* Tank Rims */}
      <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-[105%] h-6 bg-slate-600 rounded-[50%] border-2 border-slate-500 shadow-md"></div>
      <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-[105%] h-6 bg-slate-600 rounded-[50%] border-2 border-slate-500 shadow-md"></div>

      {/* Tank Level Text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <span className="text-4xl sm:text-5xl font-extrabold text-white text-shadow-md drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">
          {level.toFixed(1)}%
        </span>
      </div>

      {/* CSS for animations */}
      <style>{`
        @keyframes wave {
          0% { transform: translateX(0) translateY(0) rotate(0deg); }
          100% { transform: translateX(-25%) translateY(0) rotate(0deg); }
        }
        .animate-wave {
          animation: wave 4s cubic-bezier(0.36, 0.45, 0.63, 0.53) infinite;
        }
        .animate-wave-delay {
          animation: wave 6s cubic-bezier(0.36, 0.45, 0.63, 0.53) -1.6s infinite;
        }
        @keyframes bubble {
          0% { transform: translateY(0); opacity: 0.8; }
          100% { transform: translateY(-80vh); opacity: 0; }
        }
        .animate-bubble {
          animation: bubble linear infinite;
        }
      `}</style>
    </div>
  );
};