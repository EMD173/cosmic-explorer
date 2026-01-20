
import React, { useState, useEffect } from 'react';
import { PLANETS } from '../constants';
import { Planet } from '../types';
import PlanetRender from './PlanetRender';
import { Share2, X, LayoutGrid, Orbit, StretchHorizontal, Clock, Play, Pause, Ruler, Tag } from 'lucide-react';

interface SolarSystemProps {
    onPlanetSelect: (planet: Planet) => void;
    exploredPlanets: string[];
}

const SolarSystem: React.FC<SolarSystemProps> = ({ onPlanetSelect, exploredPlanets }) => {
    const [showQR, setShowQR] = useState(false);
    const [viewMode, setViewMode] = useState<'LINEAR' | 'ORBIT' | 'GRID'>('LINEAR');
    const [isScaleComparison, setIsScaleComparison] = useState(false);
    const [showLabels, setShowLabels] = useState(true);
    const [timeScale, setTimeScale] = useState(1);
    const [isPaused, setIsPaused] = useState(false);
    const [yearsPassed, setYearsPassed] = useState(0);

    const sun = PLANETS.find(p => p.id === 'sun')!;
    const orbitalPlanets = PLANETS.filter(p => p.id !== 'sun');

    useEffect(() => {
        if (isPaused || viewMode !== 'ORBIT') return;
        const updateInterval = 50;
        const timer = setInterval(() => {
            setYearsPassed(prev => prev + (updateInterval / 1000) * (timeScale / 16));
        }, updateInterval);
        return () => clearInterval(timer);
    }, [isPaused, timeScale, viewMode]);

    return (
        <div className="p-4 md:p-6 max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
                <div className="text-center md:text-left">
                    <h1 className="text-4xl md:text-5xl font-bold text-blue-300 drop-shadow-lg tracking-tight">Solar System Explorer</h1>
                    <p className="text-lg text-gray-300 mt-2">Mission Control: Interactive planetary map initialized.</p>
                </div>
                <div className="flex flex-wrap justify-center gap-2">
                    <button onClick={() => setViewMode('LINEAR')} className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all border ${viewMode === 'LINEAR' ? 'bg-blue-600 border-blue-400 text-white' : 'bg-white/5 border-white/10 text-gray-400'}`}>
                        <StretchHorizontal size={18} />
                        <span>System View</span>
                    </button>
                    <button onClick={() => setViewMode('ORBIT')} className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all border ${viewMode === 'ORBIT' ? 'bg-blue-600 border-blue-400 text-white' : 'bg-white/5 border-white/10 text-gray-400'}`}>
                        <Orbit size={18} />
                        <span>Simulator</span>
                    </button>
                    <button onClick={() => setViewMode('GRID')} className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all border ${viewMode === 'GRID' ? 'bg-blue-600 border-blue-400 text-white' : 'bg-white/5 border-white/10 text-gray-400'}`}>
                        <LayoutGrid size={18} />
                        <span>Cards</span>
                    </button>
                </div>
            </div>

            {viewMode === 'LINEAR' && (
                <div className="relative w-full min-h-[600px] bg-[#050505] rounded-[3rem] border border-white/5 overflow-hidden mb-12 shadow-2xl p-8 md:p-12 flex flex-col items-center animate-fade-in">
                    <div className="w-full flex justify-between items-center mb-12">
                        <h2 className="text-[1.8rem] md:text-[2.2rem] font-bold text-[#E6E6C8] tracking-[0.25em] uppercase opacity-90">Planetary Rows</h2>
                        <button
                            onClick={() => setIsScaleComparison(!isScaleComparison)}
                            className={`flex items-center space-x-2 px-4 py-2 rounded-xl border transition-all ${isScaleComparison ? 'bg-yellow-600 text-white shadow-lg' : 'bg-white/5 text-gray-400 border-white/10'}`}
                        >
                            <Ruler size={16} />
                            <span>{isScaleComparison ? 'Exit Scale View' : 'Show Real Scale'}</span>
                        </button>
                    </div>

                    <div className="relative w-full flex flex-col items-center justify-center gap-12 md:gap-24">
                        <div className="flex flex-col items-center gap-6 group cursor-pointer" onClick={() => onPlanetSelect(sun)}>
                            <div className={`transform transition-transform duration-700 ${isScaleComparison ? 'scale-[3]' : 'scale-150'}`}>
                                <PlanetRender {...sun} size={isScaleComparison ? 'w-48 h-48' : sun.size} />
                            </div>
                            <span className="text-yellow-400 font-bold text-2xl tracking-widest uppercase">SUN</span>
                        </div>

                        {/* Increased gap-x and gap-y to handle large Saturn rings */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-20 md:gap-x-24 gap-y-24 w-full max-w-5xl">
                            {orbitalPlanets.map((planet) => (
                                <div key={planet.id} className="flex flex-col items-center justify-end gap-6 group cursor-pointer" onClick={() => onPlanetSelect(planet)}>
                                    <div className="transform transition-all duration-700" style={{ transform: isScaleComparison ? `scale(${Math.max(0.2, planet.realSizeScale / 2)})` : 'scale(1)' }}>
                                        <PlanetRender {...planet} />
                                    </div>
                                    <div className="text-center">
                                        <span className="block text-white font-bold text-xl uppercase tracking-tighter group-hover:text-blue-300 transition-colors">{planet.name}</span>
                                        {isScaleComparison && <span className="text-[10px] text-yellow-500 font-mono">Size: {planet.realSizeScale}x Earth</span>}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {viewMode === 'ORBIT' && (
                <div className="relative w-full h-[400px] md:h-[600px] lg:h-[740px] bg-black/60 rounded-[2rem] md:rounded-[3rem] border border-white/10 overflow-hidden mb-12 shadow-2xl animate-fade-in flex flex-col items-center justify-center">
                    {/* Control Panel - Bottom on mobile, top-left on desktop */}
                    <div className="absolute bottom-4 left-4 right-4 md:top-8 md:left-8 md:right-auto md:bottom-auto z-50 bg-[#0A0A0F]/90 backdrop-blur-xl p-4 md:p-6 rounded-2xl md:rounded-[2rem] border border-white/10 md:w-64 flex flex-row md:flex-col items-center md:items-stretch gap-3 md:gap-4">
                        <div className="bg-black/40 p-2 md:p-3 rounded-xl border border-white/5 text-center flex-1 md:flex-none">
                            <span className="text-[8px] md:text-[10px] font-bold text-blue-400 uppercase tracking-widest">Speed</span>
                            <div className="text-lg md:text-2xl font-mono text-white">{timeScale.toFixed(1)}x</div>
                            <input type="range" min="0.1" max="10" step="0.1" value={timeScale} onChange={(e) => setTimeScale(parseFloat(e.target.value))} aria-label="Time scale" title="Adjust simulation speed" className="w-full mt-1 md:mt-2 h-2 md:h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-blue-500" />
                        </div>
                        <div className="flex gap-2">
                            <button onClick={() => setIsPaused(!isPaused)} aria-label={isPaused ? "Play" : "Pause"} title={isPaused ? "Play" : "Pause"} className="p-3 md:p-2 rounded-xl bg-white/5 border border-white/10 text-gray-400 flex justify-center hover:bg-white/10 min-w-[44px] min-h-[44px] items-center">
                                {isPaused ? <Play size={18} fill="currentColor" /> : <Pause size={18} fill="currentColor" />}
                            </button>
                            <button onClick={() => setShowLabels(!showLabels)} aria-label={showLabels ? "Hide labels" : "Show labels"} title={showLabels ? "Hide labels" : "Show labels"} className={`p-3 md:p-2 rounded-xl border flex justify-center transition-all min-w-[44px] min-h-[44px] items-center ${showLabels ? 'bg-blue-600 border-blue-500 text-white' : 'bg-white/5 border-white/10 text-gray-400'}`}>
                                <Tag size={18} />
                            </button>
                        </div>
                    </div>

                    <div className="absolute inset-0 flex items-center justify-center preserve-3d rotate-x-[65deg]">
                        <div className="absolute z-10 rotate-x-[-65deg]">
                            <PlanetRender {...sun} size="w-20 h-20 md:w-32 md:h-32" />
                        </div>

                        {/* Improved Asteroid Belt */}
                        <div className="absolute rounded-full border border-dashed border-white/5 opacity-40 animate-[spin_240s_linear_infinite] hidden md:block" style={{ width: '420px', height: '420px' }}>
                            {[...Array(80)].map((_, i) => (
                                <div key={i} className="absolute bg-gray-500 shadow-inner" style={{
                                    top: '50%', left: '50%',
                                    width: `${Math.random() * 3 + 1}px`, height: `${Math.random() * 3 + 1}px`,
                                    clipPath: `polygon(${Array.from({ length: 6 }, () => `${Math.random() * 100}% ${Math.random() * 100}%`).join(', ')})`,
                                    transform: `rotate(${i * 4.5 + Math.random() * 5}deg) translate(${210 + Math.random() * 20}px)`
                                }}></div>
                            ))}
                        </div>

                        {orbitalPlanets.map((planet) => {
                            const duration = planet.orbitSpeed / timeScale;
                            // Scale orbit distances for mobile
                            const orbitSize = planet.orbitDistance * 2.5;
                            return (
                                <div key={planet.id} className="absolute rounded-full border border-white/5 preserve-3d" style={{ width: `min(${orbitSize}px, 90vw)`, height: `min(${orbitSize}px, 90vw)`, animation: `spin ${duration}s linear infinite`, animationPlayState: isPaused ? 'paused' : 'running' }}>
                                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 cursor-pointer z-20 preserve-3d" onClick={() => onPlanetSelect(planet)} style={{ animation: `counter-spin ${duration}s linear infinite`, animationPlayState: isPaused ? 'paused' : 'running' }}>
                                        <div className="rotate-x-[-65deg] flex flex-col items-center">
                                            <div className="transition-transform hover:scale-150 active:scale-150"><PlanetRender {...planet} size="w-6 h-6 md:w-8 md:h-8" /></div>
                                            {showLabels && (
                                                <span className="mt-1 md:mt-2 text-[6px] md:text-[8px] font-black text-white/60 uppercase tracking-widest bg-black/40 px-1 md:px-1.5 py-0.5 rounded backdrop-blur-sm border border-white/5 whitespace-nowrap">
                                                    {planet.name}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}

            {viewMode === 'GRID' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 animate-fade-in mb-12">
                    {orbitalPlanets.map((planet) => (
                        <button key={planet.id} onClick={() => onPlanetSelect(planet)} className="group relative bg-white/5 backdrop-blur-md rounded-2xl p-6 flex flex-col items-center border border-white/10 hover:border-blue-400 transition-all shadow-lg hover:shadow-blue-500/10">
                            <div className="my-6 transform transition-transform group-hover:scale-110 duration-500"><PlanetRender {...planet} /></div>
                            <h2 className="text-2xl font-bold uppercase tracking-tighter group-hover:text-blue-300">{planet.name}</h2>
                            <p className="text-xs font-mono text-gray-500 uppercase">{planet.distanceText}</p>
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

export default SolarSystem;
