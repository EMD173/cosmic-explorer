import React, { useState, useEffect } from 'react';
import { PLANETS } from '../constants';
import PlanetRender from './PlanetRender';
import { RotateCcw, ArrowLeft, Brain } from 'lucide-react';

interface Card {
  id: number;
  planetId: string;
  isFlipped: boolean;
  isMatched: boolean;
}

const MemoryMatch: React.FC<{ onHome: () => void }> = ({ onHome }) => {
  const [cards, setCards] = useState<Card[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const orbitalPlanets = PLANETS.filter(p => p.id !== 'sun');

  const initGame = () => {
    const pairs = [...orbitalPlanets, ...orbitalPlanets]
      .sort(() => Math.random() - 0.5)
      .map((p, i) => ({
        id: i,
        planetId: p.id,
        isFlipped: false,
        isMatched: false
      }));
    setCards(pairs);
    setFlipped([]);
    setMoves(0);
  };

  useEffect(() => { initGame(); }, []);

  const handleFlip = (id: number) => {
    if (flipped.length === 2 || cards[id].isMatched || cards[id].isFlipped) return;
    
    const newCards = [...cards];
    newCards[id].isFlipped = true;
    setCards(newCards);
    
    const newFlipped = [...flipped, id];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(m => m + 1);
      const [first, second] = newFlipped;
      if (cards[first].planetId === cards[second].planetId) {
        setTimeout(() => {
          setCards(prev => prev.map(c => 
            (c.id === first || c.id === second) ? { ...c, isMatched: true } : c
          ));
          setFlipped([]);
        }, 600);
      } else {
        setTimeout(() => {
          setCards(prev => prev.map(c => 
            (c.id === first || c.id === second) ? { ...c, isFlipped: false } : c
          ));
          setFlipped([]);
        }, 1000);
      }
    }
  };

  const isWon = cards.length > 0 && cards.every(c => c.isMatched);

  return (
    <div className="max-w-4xl mx-auto p-4 animate-fade-in mt-6">
      <div className="flex justify-between items-center mb-10">
        <div className="flex items-center space-x-4">
            <div className="bg-indigo-600 p-3 rounded-2xl shadow-lg shadow-indigo-600/20"><Brain size={24}/></div>
            <div>
                <h2 className="text-3xl font-black uppercase tracking-tighter">Cosmic Memory</h2>
                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Neural Link Sync: {moves} Attempts</p>
            </div>
        </div>
        <div className="flex gap-2">
            <button onClick={initGame} className="bg-white/5 p-3 rounded-xl hover:bg-white/10 transition-colors"><RotateCcw size={20}/></button>
            <button onClick={onHome} className="bg-white/5 p-3 rounded-xl hover:bg-white/10 transition-colors"><ArrowLeft size={20}/></button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {cards.map(card => {
          const planet = orbitalPlanets.find(p => p.id === card.planetId)!;
          return (
            <button 
              key={card.id}
              onClick={() => handleFlip(card.id)}
              className={`aspect-square rounded-3xl transition-all duration-500 preserve-3d relative ${card.isFlipped || card.isMatched ? '[transform:rotateY(180deg)]' : ''}`}
            >
                <div className="absolute inset-0 bg-white/5 border border-white/10 rounded-3xl flex items-center justify-center [backface-visibility:hidden]">
                    <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-blue-500/40 font-black text-2xl">?</div>
                </div>
                <div className={`absolute inset-0 rounded-3xl flex flex-col items-center justify-center [backface-visibility:hidden] [transform:rotateY(180deg)] border ${card.isMatched ? 'bg-green-500/10 border-green-500 shadow-[0_0_20px_rgba(34,197,94,0.1)]' : 'bg-white/10 border-white/20'}`}>
                    <PlanetRender {...planet} size="w-16 h-16" />
                    <span className="mt-3 text-[10px] font-black uppercase tracking-widest text-white/60">{planet.name}</span>
                </div>
            </button>
          )
        })}
      </div>

      {isWon && (
          <div className="mt-12 text-center animate-bounce">
              <h3 className="text-3xl font-black text-green-400 mb-2 uppercase">Sync Complete!</h3>
              <p className="text-gray-400">Your brain is as sharp as a supernova!</p>
          </div>
      )}
    </div>
  );
};

export default MemoryMatch;