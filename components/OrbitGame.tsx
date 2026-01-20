import React, { useState } from 'react';
import { PLANETS } from '../constants';
import { Planet } from '../types';
import { ArrowUp, ArrowDown, CheckCircle, RotateCcw, Lightbulb } from 'lucide-react';
import PlanetRender from './PlanetRender';

interface OrbitGameProps {
  onWin: () => void;
  onHome: () => void;
}

const OrbitGame: React.FC<OrbitGameProps> = ({ onWin, onHome }) => {
  const [currentOrder, setCurrentOrder] = useState<Planet[]>(() => {
    return [...PLANETS].sort(() => Math.random() - 0.5);
  });
  const [success, setSuccess] = useState(false);
  const [attempts, setAttempts] = useState(0);

  const movePlanet = (index: number, direction: 'up' | 'down') => {
    if (success) return;
    const newOrder = [...currentOrder];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    
    if (targetIndex >= 0 && targetIndex < newOrder.length) {
      [newOrder[index], newOrder[targetIndex]] = [newOrder[targetIndex], newOrder[index]];
      setCurrentOrder(newOrder);
    }
  };

  const checkOrder = () => {
    setAttempts(a => a + 1);
    const correctIds = PLANETS.map(p => p.id);
    const currentIds = currentOrder.map(p => p.id);
    
    if (JSON.stringify(correctIds) === JSON.stringify(currentIds)) {
      setSuccess(true);
      onWin();
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 text-center mt-6 animate-fade-in">
      <h2 className="text-4xl font-black mb-2 text-blue-300 uppercase tracking-tighter">Planet Order Challenge</h2>
      <p className="mb-8 text-gray-400 font-medium">Drag the planets into their correct order starting from the Sun.</p>

      <div className="bg-blue-600/10 border border-blue-500/20 p-5 rounded-3xl mb-8 flex items-center justify-center space-x-4 max-w-xl mx-auto group">
        <Lightbulb className="text-yellow-400 group-hover:animate-pulse" size={24} />
        <div className="text-left">
            <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest block mb-1">Mission Hint</span>
            <p className="text-sm font-bold text-gray-200">
                <span className="text-white">M</span>y <span className="text-white">V</span>ery <span className="text-white">E</span>ducated <span className="text-white">M</span>other <span className="text-white">J</span>ust <span className="text-white">S</span>erved <span className="text-white">U</span>s <span className="text-white">N</span>achos
            </p>
        </div>
      </div>

      {success && (
        <div className="bg-green-600/20 border border-green-500 text-green-300 p-8 rounded-[3rem] mb-8 animate-bounce">
          <div className="flex items-center justify-center gap-6">
             <CheckCircle size={48} />
             <div className="text-left">
                <h3 className="text-3xl font-black uppercase">Orbit Stabilized!</h3>
                <p className="text-lg opacity-80">You've successfully mapped the solar system.</p>
             </div>
          </div>
          <button onClick={onHome} className="mt-6 bg-green-600 hover:bg-green-500 text-white px-10 py-3 rounded-2xl font-black uppercase tracking-widest transition-all">Return to Mission Hub</button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 max-w-xl mx-auto bg-white/5 p-8 rounded-[3rem] border border-white/10 shadow-2xl">
         <div className="flex items-center justify-center pb-6 text-yellow-400 font-black tracking-[0.4em] uppercase text-xs border-b border-white/5 mb-4">
            ☀️ STAR-CENTER: THE SUN ☀️
         </div>
         
         {currentOrder.map((planet, index) => (
           <div key={planet.id} className={`flex items-center justify-between p-4 rounded-2xl transition-all ${success ? 'bg-green-500/10 border border-green-500/30' : 'bg-white/5 border border-white/5 hover:bg-white/10'}`}>
              <div className="flex items-center gap-6">
                 <div className="w-6 text-gray-600 font-black text-xs">
                    {index + 1}
                 </div>
                 <div className="transform scale-90 group-hover:scale-110 transition-transform">
                     <PlanetRender {...planet} size="w-12 h-12" />
                 </div>
                 <span className="font-black uppercase tracking-tighter text-lg">{planet.name}</span>
              </div>
              
              {!success && (
                  <div className="flex gap-2">
                    <button onClick={() => movePlanet(index, 'up')} disabled={index === 0} className="p-2.5 bg-white/5 hover:bg-blue-600 rounded-xl disabled:opacity-10 transition-all"><ArrowUp size={20} /></button>
                    <button onClick={() => movePlanet(index, 'down')} disabled={index === currentOrder.length - 1} className="p-2.5 bg-white/5 hover:bg-blue-600 rounded-xl disabled:opacity-10 transition-all"><ArrowDown size={20} /></button>
                  </div>
              )}
           </div>
         ))}
      </div>

      {!success && (
          <div className="mt-10">
              <button 
                onClick={checkOrder}
                className="bg-blue-600 hover:bg-blue-500 text-white text-xl font-black py-4 px-16 rounded-2xl shadow-xl shadow-blue-600/20 transition-all transform hover:-translate-y-1 uppercase tracking-widest"
              >
                  Verify Orbits
              </button>
              <p className="mt-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">System Scan: {attempts} Attempts</p>
          </div>
      )}
    </div>
  );
};

export default OrbitGame;