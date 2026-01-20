
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { PLANETS } from '../constants';
// Added Flag to the imports from lucide-react
import { Rocket, Timer, RotateCcw, Play, Pause, FastForward, Info, Trophy, ArrowLeft, Clock, Flag } from 'lucide-react';
import PlanetRender from './PlanetRender';

// Realistic orbital periods in Earth Years
const REALISTIC_PERIODS: Record<string, number> = {
  mercury: 0.24,
  venus: 0.615,
  earth: 1.0,
  mars: 1.88,
  jupiter: 11.86,
  saturn: 29.45,
  uranus: 84.02,
  neptune: 164.79
};

const OrbitRace: React.FC<{ onHome: () => void }> = ({ onHome }) => {
  const [racing, setRacing] = useState(false);
  const [earthYears, setEarthYears] = useState(0);
  const [speedMultiplier, setSpeedMultiplier] = useState(1);
  const [laps, setLaps] = useState<Record<string, number>>({});
  
  // Use refs for positions to keep the animation smooth at 60fps
  const positionsRef = useRef<Record<string, number>>({});
  const lastTimeRef = useRef<number>(0);
  const orbitalPlanets = useMemo(() => PLANETS.filter(p => p.id !== 'sun'), []);

  // Initialize laps and positions
  useEffect(() => {
    const initialLaps: Record<string, number> = {};
    const initialPositions: Record<string, number> = {};
    orbitalPlanets.forEach(p => {
      initialLaps[p.id] = 0;
      initialPositions[p.id] = 0;
    });
    setLaps(initialLaps);
    positionsRef.current = initialPositions;
  }, [orbitalPlanets]);

  const startRace = () => {
    // Reset positions to 12 o'clock (0 degrees)
    const resetPos: Record<string, number> = {};
    const resetLaps: Record<string, number> = {};
    orbitalPlanets.forEach(p => {
      resetPos[p.id] = 0;
      resetLaps[p.id] = 0;
    });
    positionsRef.current = resetPos;
    setLaps(resetLaps);
    setEarthYears(0);
    setRacing(true);
    lastTimeRef.current = performance.now();
  };

  useEffect(() => {
    if (!racing) return;

    let frameId: number;
    const update = (time: number) => {
      const deltaTime = (time - lastTimeRef.current) / 1000; // in seconds
      lastTimeRef.current = time;

      // Base: 1 Earth Year per 10 seconds at 1x multiplier
      const yearIncrement = (deltaTime / 10) * speedMultiplier;
      
      setEarthYears(prev => prev + yearIncrement);

      const newLaps = { ...laps };
      let lapsChanged = false;

      orbitalPlanets.forEach(p => {
        const period = REALISTIC_PERIODS[p.id] || 1;
        // Degrees per second: (360 / (10 * period)) * speedMultiplier
        const degPerSec = (360 / (10 * period)) * speedMultiplier;
        const deltaDeg = degPerSec * deltaTime;
        
        const oldPos = positionsRef.current[p.id] || 0;
        const newPos = oldPos + deltaDeg;
        positionsRef.current[p.id] = newPos;

        const oldLaps = Math.floor(oldPos / 360);
        const currentLaps = Math.floor(newPos / 360);
        
        if (currentLaps > oldLaps) {
          newLaps[p.id] = currentLaps;
          lapsChanged = true;
        }
      });

      if (lapsChanged) {
        setLaps(newLaps);
      }

      frameId = requestAnimationFrame(update);
    };

    frameId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frameId);
  }, [racing, speedMultiplier, laps, orbitalPlanets]);

  const resetRace = () => {
    setRacing(false);
    setEarthYears(0);
    const resetLaps: Record<string, number> = {};
    const resetPos: Record<string, number> = {};
    orbitalPlanets.forEach(p => {
      resetLaps[p.id] = 0;
      resetPos[p.id] = 0;
    });
    setLaps(resetLaps);
    positionsRef.current = resetPos;
  };

  const sortedRankings = [...orbitalPlanets].sort((a, b) => {
    const lapsA = (positionsRef.current[a.id] || 0) / 360;
    const lapsB = (positionsRef.current[b.id] || 0) / 360;
    return lapsB - lapsA;
  });

  const multipliers = [1, 10, 100, 1000];

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8 animate-fade-in pb-24">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-6">
        <div>
          <div className="inline-flex items-center space-x-2 bg-red-500/10 border border-red-500/20 px-4 py-1 rounded-full mb-3">
            <Flag size={14} className="text-red-400" />
            <span className="text-[10px] font-black uppercase tracking-widest text-red-300">Telemetry Race Mode</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-white">The Great Orbit Race</h2>
          <p className="text-gray-400 font-medium">Watch the physics of the solar system in real-time. Earth is our baseline.</p>
        </div>
        
        <div className="flex items-center space-x-3 bg-white/5 p-2 rounded-2xl border border-white/10">
          <button onClick={onHome} className="p-3 hover:bg-white/5 rounded-xl transition-colors"><ArrowLeft size={20}/></button>
          <div className="w-px h-8 bg-white/10 mx-2"></div>
          {racing ? (
            <button onClick={() => setRacing(false)} className="bg-yellow-600 hover:bg-yellow-500 text-white px-6 py-3 rounded-xl font-bold flex items-center space-x-2 shadow-lg shadow-yellow-600/20">
              <Pause size={18} fill="currentColor" />
              <span>PAUSE</span>
            </button>
          ) : (
            <button onClick={startRace} className="bg-red-600 hover:bg-red-500 text-white px-6 py-3 rounded-xl font-bold flex items-center space-x-2 shadow-lg shadow-red-600/20">
              <Play size={18} fill="currentColor" />
              <span>{earthYears === 0 ? 'START RACE' : 'RESUME'}</span>
            </button>
          )}
          <button onClick={resetRace} className="p-3 hover:bg-white/5 rounded-xl transition-colors text-gray-400"><RotateCcw size={20}/></button>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Race Tracks (Left/Center) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-[#050508]/80 backdrop-blur-xl border border-white/5 rounded-[3rem] p-8 md:p-12 relative overflow-hidden shadow-2xl">
            {/* Race Stats HUD */}
            <div className="flex justify-between items-center mb-12 relative z-10">
               <div className="bg-black/40 border border-white/10 px-6 py-4 rounded-2xl">
                  <span className="block text-[10px] font-black text-blue-400 uppercase tracking-widest mb-1">Mission Clock</span>
                  <div className="flex items-baseline space-x-2">
                    <span className="text-4xl font-mono text-white">{earthYears.toFixed(2)}</span>
                    <span className="text-xs font-bold text-gray-500 uppercase">Earth Years</span>
                  </div>
               </div>

               <div className="flex space-x-2">
                  {multipliers.map(m => (
                    <button 
                      key={m} 
                      onClick={() => setSpeedMultiplier(m)}
                      className={`px-4 py-2 rounded-xl font-mono text-xs font-black transition-all border ${speedMultiplier === m ? 'bg-blue-600 border-blue-400 text-white' : 'bg-white/5 border-white/10 text-gray-500'}`}
                    >
                      {m}x
                    </button>
                  ))}
               </div>
            </div>

            {/* Tracks */}
            <div className="space-y-3 relative z-10">
              {orbitalPlanets.map((planet) => {
                const currentPos = (positionsRef.current[planet.id] || 0) % 360;
                const lapCount = laps[planet.id] || 0;
                return (
                  <div key={planet.id} className="group relative">
                    <div className="flex items-center h-14 bg-white/5 rounded-2xl border border-transparent hover:border-white/10 transition-colors px-6">
                      <div className="w-24 flex-shrink-0 flex items-center space-x-3">
                        <span className="text-xs font-black uppercase text-gray-500 tracking-tighter">{planet.name}</span>
                        {lapCount > 0 && (
                          <div className="bg-blue-500/10 text-blue-400 text-[8px] font-black px-1.5 py-0.5 rounded border border-blue-500/20">
                             LAPS: {lapCount}
                          </div>
                        )}
                      </div>

                      <div className="flex-1 relative h-1 bg-white/5 rounded-full mx-6">
                        {/* Finish Line Indicator */}
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-4 bg-red-500/50 rounded-full z-0"></div>
                        
                        {/* Trail */}
                        <div 
                          className="absolute left-0 top-0 h-full bg-gradient-to-r from-transparent to-blue-500/30 rounded-full transition-all duration-75"
                          style={{ width: `${(currentPos / 360) * 100}%` }}
                        ></div>

                        {/* Planet Runner */}
                        <div 
                          className="absolute top-1/2 -translate-y-1/2 transition-all duration-75 pointer-events-none"
                          style={{ left: `${(currentPos / 360) * 100}%` }}
                        >
                           <div className="relative transform hover:scale-150 transition-transform -translate-x-1/2">
                              <PlanetRender {...planet} size="w-8 h-8" />
                              <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-blue-400 rounded-full animate-ping"></div>
                           </div>
                        </div>
                      </div>

                      <div className="w-16 flex-shrink-0 text-right">
                         <span className="font-mono text-[10px] text-gray-500 uppercase">
                           {(REALISTIC_PERIODS[planet.id] * 365).toFixed(0)}d
                         </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Visual Guide Overlay */}
            <div className="mt-8 flex justify-between text-[10px] font-black uppercase tracking-[0.3em] text-gray-700 px-4">
               <span>START // FINISH</span>
               <div className="flex items-center space-x-2">
                 <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                 <span>SENSORS: ACTIVE</span>
               </div>
            </div>
          </div>
        </div>

        {/* Education & Ranking (Right) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Rankings Panel */}
          <div className="bg-[#0A0A0F]/80 backdrop-blur-xl border border-white/5 rounded-[2.5rem] p-8 shadow-xl">
             <div className="flex items-center space-x-3 mb-6">
                <Trophy className="text-yellow-500" size={20} />
                <h3 className="font-black text-xs uppercase tracking-widest text-gray-400">Velocity Rankings</h3>
             </div>

             <div className="space-y-3">
                {sortedRankings.map((p, i) => (
                  <div key={p.id} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
                    <div className="flex items-center space-x-3">
                      <span className="text-[10px] font-bold text-gray-600 w-4">{i + 1}</span>
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }}></div>
                      <span className="text-xs font-black uppercase tracking-tight text-gray-300">{p.name}</span>
                    </div>
                    <div className="text-right">
                       <span className="block text-[9px] font-bold text-blue-400 uppercase">{(positionsRef.current[p.id] / 360).toFixed(1)} Orbits</span>
                    </div>
                  </div>
                ))}
             </div>
          </div>

          {/* Educational Insight */}
          <div className="bg-gradient-to-br from-blue-900/20 to-purple-900/10 border border-blue-500/20 rounded-[2.5rem] p-8 shadow-xl relative overflow-hidden group">
             <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <Rocket size={120} />
             </div>
             
             <div className="relative z-10">
                <div className="flex items-center space-x-3 mb-4">
                   <Info className="text-blue-400" size={20} />
                   <h3 className="font-black text-xs uppercase tracking-widest text-blue-300">Astra Science Log</h3>
                </div>
                
                <p className="text-sm text-gray-300 leading-relaxed mb-6 font-medium">
                  {earthYears < 1 ? (
                    "Initiating orbital comparison. Mercury is the speedster of our system, while the outer giants take a lifetime to complete a single lap."
                  ) : (
                    `While Earth has completed ${Math.floor(earthYears)} orbits, Mercury has already zoomed around the Sun ${laps.mercury || 0} times! This is because planets closer to the Sun experience stronger gravity and must move faster to stay in orbit.`
                  )}
                </p>

                <div className="space-y-4">
                  <div className="flex items-center space-x-4 bg-black/40 p-4 rounded-2xl border border-white/5">
                    <Clock size={24} className="text-indigo-400" />
                    <div>
                      <span className="block text-[10px] font-black text-indigo-400 uppercase">Earth Orbit Time</span>
                      <p className="text-xs font-bold text-gray-400">365.25 Days (1.00 Year)</p>
                    </div>
                  </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrbitRace;
