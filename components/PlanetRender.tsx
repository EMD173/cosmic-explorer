
import React from 'react';
import { Planet } from '../types';

interface PlanetRenderProps extends Partial<Planet> {
  size: string;
  gradient?: string;
  textureUrl?: string;
  hasRings?: boolean;
  type?: 'terrestrial' | 'gas' | 'ice';
}

const PlanetRender: React.FC<PlanetRenderProps> = ({ name, size, gradient, hasRings, type }) => {
  const planetName = name?.toLowerCase() || '';
  const isSun = planetName === 'sun';

  const getTheme = () => {
    switch (planetName) {
      case 'sun': return { base: 'bg-[radial-gradient(circle_at_center,_#FFF7ED_0%,_#FDE047_30%,_#F97316_70%,_#EA580C_100%)]', shadow: '0 0 50px #EA580C' };
      case 'mercury': return { base: 'bg-[#8c8c8c]', shadow: 'inset -15px -15px 30px rgba(0,0,0,0.7)' };
      case 'venus': return { base: 'bg-[#e3bb76]', shadow: 'inset -15px -15px 30px rgba(139,69,19,0.5)' };
      case 'earth': return { base: 'bg-[#2b82c9]', shadow: 'inset -15px -15px 30px rgba(0,0,50,0.6)' };
      case 'mars': return { base: 'bg-[#c1440e]', shadow: 'inset -15px -15px 30px rgba(60,0,0,0.7)' };
      case 'jupiter': return { base: 'bg-[#d8ca9d]', shadow: 'inset -15px -15px 40px rgba(0,0,0,0.5)' };
      case 'saturn': return { base: 'bg-[#eaddca]', shadow: 'inset -15px -15px 40px rgba(0,0,0,0.5)' };
      case 'uranus': return { base: 'bg-[#6dd5ed]', shadow: 'inset -15px -15px 30px rgba(0,50,50,0.4)' };
      case 'neptune': return { base: 'bg-[#3f54ba]', shadow: 'inset -15px -15px 30px rgba(0,0,80,0.6)' };
      default: return { base: gradient || 'bg-gray-700', shadow: 'inset -10px -10px 20px rgba(0,0,0,0.5)' };
    }
  };

  const theme = getTheme();

  return (
    <div className={`relative ${size} flex-shrink-0 flex items-center justify-center group`}>
      {/* Atmosphere / Glow */}
      <div className={`absolute inset-[-20%] rounded-full opacity-40 blur-2xl ${isSun ? 'bg-orange-600 animate-pulse' : 'bg-white/5'}`}></div>

      {/* Main Body */}
      <div 
        className={`w-full h-full rounded-full overflow-hidden relative z-10 ${theme.base}`}
        style={{ boxShadow: isSun ? theme.shadow : `${theme.shadow}, 5px 5px 15px rgba(255,255,255,0.1)` }}
      >
        {/* Surface Details Layer */}
        <div className="absolute inset-0 z-10 pointer-events-none">
          {planetName === 'jupiter' && (
            <div className="absolute inset-0 opacity-40 mix-blend-overlay flex flex-col justify-around">
              {[...Array(12)].map((_, i) => (
                <div key={i} className={`h-1.5 w-full ${i % 3 === 0 ? 'bg-[#78350F]' : i % 3 === 1 ? 'bg-white' : 'bg-[#a52a2a]'}`}></div>
              ))}
            </div>
          )}

          {planetName === 'venus' && (
            <div className="absolute inset-0 opacity-40 animate-[spin_120s_linear_infinite] bg-[conic-gradient(from_0deg,_transparent,_rgba(255,255,255,0.2),_transparent)]"></div>
          )}

          {planetName === 'earth' && (
            <>
              {/* Polar Ice Caps */}
              <div className="absolute top-0 w-full h-[12%] bg-white/60 blur-sm rounded-t-full"></div>
              <div className="absolute bottom-0 w-full h-[12%] bg-white/60 blur-sm rounded-b-full"></div>
              {/* Continents */}
              <div className="absolute inset-0 opacity-50 mix-blend-multiply bg-[radial-gradient(circle_at_20%_30%,_#228B22_10%,_transparent_40%),radial-gradient(circle_at_70%_60%,_#228B22_20%,_transparent_50%),radial-gradient(circle_at_40%_80%,_#228B22_15%,_transparent_45%)]"></div>
              {/* Clouds */}
              <div className="absolute inset-0 opacity-30 animate-[spin_45s_linear_infinite] bg-[radial-gradient(circle_at_center,_white_1px,transparent_4px)] bg-[length:25px_25px]"></div>
            </>
          )}

          {planetName === 'mars' && (
            <>
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[25%] h-[8%] bg-white/80 blur-[2px] rounded-full shadow-[0_0_10px_white]"></div>
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[20%] h-[6%] bg-white/70 blur-[2px] rounded-full"></div>
              <div className="absolute inset-0 bg-[radial-gradient(circle,_rgba(0,0,0,0.3)_10%,_transparent_40%)] bg-[length:40px_40px] opacity-20"></div>
            </>
          )}

          {planetName === 'mercury' && (
             <div className="absolute inset-0 bg-[radial-gradient(circle,_#000_1px,transparent_2px)] bg-[length:12px_12px] opacity-30"></div>
          )}

          {planetName === 'neptune' && (
             <div className="absolute top-[40%] left-[25%] w-[25%] h-[18%] bg-blue-950/60 rounded-full blur-md border border-blue-900/20"></div>
          )}
        </div>

        {/* Global Lighting Highlight */}
        <div className="absolute inset-0 z-20 pointer-events-none bg-[radial-gradient(circle_at_30%_30%,_rgba(255,255,255,0.25)_0%,_transparent_65%)]"></div>
      </div>

      {/* Realistic Rings for Saturn */}
      {hasRings && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300%] h-[55%] pointer-events-none rotate-[-26deg] z-0">
          {/* Ring D (Innermost, faint) */}
          <div className="absolute inset-[38%] rounded-[50%] border-[4px] border-amber-900/10"></div>
          
          {/* Ring C */}
          <div className="absolute inset-[32%] rounded-[50%] border-[8px] border-amber-800/20"></div>
          
          {/* Ring B (Broadest and brightest) */}
          <div className="absolute inset-[18%] rounded-[50%] border-[22px] border-amber-200/50 shadow-[0_0_15px_rgba(251,191,36,0.2)]">
             <div className="absolute inset-0 rounded-[50%] bg-[repeating-radial-gradient(circle_at_center,_transparent_0px,_rgba(217,119,6,0.15)_2px,_transparent_4px)]"></div>
          </div>
          
          {/* Cassini Division - The famous gap */}
          <div className="absolute inset-[15%] rounded-[50%] border-[3.5px] border-black/95 shadow-[0_0_8px_rgba(0,0,0,0.8)]"></div>
          
          {/* Ring A */}
          <div className="absolute inset-[4%] rounded-[50%] border-[14px] border-amber-400/40 shadow-[0_0_10px_rgba(251,191,36,0.1)]">
             <div className="absolute inset-0 rounded-[50%] bg-[repeating-radial-gradient(circle_at_center,_transparent_0px,_rgba(251,191,36,0.15)_3px,_transparent_6px)]"></div>
          </div>
          
          {/* Encke Gap (Tiny gap in Ring A) */}
          <div className="absolute inset-[6%] rounded-[50%] border-[1.5px] border-black/60"></div>
          
          {/* Ring F (Outermost, thin) */}
          <div className="absolute inset-[-4%] rounded-[50%] border-[2px] border-amber-100/30"></div>

          {/* Planet Shadow on Rings */}
          <div className="absolute top-[48%] left-1/2 -translate-x-1/2 w-[85%] h-[6%] bg-black/85 blur-[5px] z-[15]"></div>
        </div>
      )}
    </div>
  );
};

export default PlanetRender;
