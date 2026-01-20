import React, { useState, useEffect } from 'react';
import { Planet, PlanetData } from '../types';
import { fetchPlanetData, askPlanetQuestion } from '../services/aiService';
import PlanetRender from './PlanetRender';
import { Send, ArrowLeft, Thermometer, Ruler, Sun, Info, Loader, Sparkles, Moon, Clock } from 'lucide-react';

interface PlanetDetailProps {
  planet: Planet;
  onBack: () => void;
  onQuestionAsked: () => void;
  onDataLoaded: () => void;
}

const PlanetDetail: React.FC<PlanetDetailProps> = ({ planet, onBack, onQuestionAsked, onDataLoaded }) => {
  const [data, setData] = useState<PlanetData | null>(null);
  const [loading, setLoading] = useState(true);
  const [question, setQuestion] = useState('');
  const [chatHistory, setChatHistory] = useState<{ q: string; a: string }[]>([]);
  const [asking, setAsking] = useState(false);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      setLoading(true);
      const result = await fetchPlanetData(planet.name);
      if (mounted) {
        setData(result);
        setLoading(false);
        onDataLoaded();
      }
    };
    load();
    return () => { mounted = false; };
  }, [planet.name]);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;
    setAsking(true);
    const answer = await askPlanetQuestion(planet.name, question);
    setChatHistory(prev => [...prev, { q: question, a: answer }]);
    setQuestion('');
    setAsking(false);
    onQuestionAsked();
  };

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-6 animate-fade-in mb-20">
      <button onClick={onBack} className="flex items-center text-blue-400 hover:text-white mb-8 transition-all group">
        <div className="bg-white/5 p-2 rounded-lg mr-3 group-hover:bg-blue-500/20 transition-colors">
          <ArrowLeft size={20} />
        </div>
        <span className="font-bold tracking-widest uppercase text-xs">Return to Orbit</span>
      </button>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-8">
          <div className="relative bg-[#0A0A0F] rounded-[3rem] p-12 flex flex-col items-center justify-center border border-white/5 shadow-2xl overflow-hidden">
            <div className="absolute inset-0 opacity-10 pointer-events-none mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/handmade-paper.png')]"></div>
            <div className="transform scale-[1.8] mb-12 mt-8"><PlanetRender {...planet} size="w-48 h-48" /></div>
            <div className="text-center z-10">
              <h1 className="text-6xl font-black mb-2 tracking-tighter uppercase">{planet.name}</h1>
              <p className="text-lg text-blue-200/60 font-medium italic">"{planet.description}"</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/5 border border-white/10 p-6 rounded-[2rem]">
              <Thermometer className="text-red-400 mb-3" size={24} />
              <span className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Avg Temperature</span>
              <div className="font-mono text-lg text-white">{planet.temperatureAvg}</div>
            </div>
            <div className="bg-white/5 border border-white/10 p-6 rounded-[2rem]">
              <Clock className="text-blue-400 mb-3" size={24} />
              <span className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Year Length</span>
              <div className="font-mono text-lg text-white">{planet.yearLength}</div>
            </div>
            <div className="bg-white/5 border border-white/10 p-6 rounded-[2rem]">
              <Moon className="text-gray-400 mb-3" size={24} />
              <span className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Moons</span>
              <div className="font-mono text-xl text-white">{planet.moons}</div>
            </div>
            <div className="bg-white/5 border border-white/10 p-6 rounded-[2rem]">
              <Ruler className="text-yellow-400 mb-3" size={24} />
              <span className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Distance (Sun)</span>
              <div className="font-mono text-sm text-white truncate">{planet.distanceText}</div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-8">
          {loading ? (
            <div className="bg-white/5 rounded-[3rem] p-12 border border-white/5 flex flex-col items-center justify-center min-h-[400px]">
              <Loader className="animate-spin text-blue-500 mb-6" size={48} />
              <h3 className="text-xl font-bold tracking-widest uppercase opacity-40">Synchronizing Uplink...</h3>
            </div>
          ) : (
            <>
              <div className="bg-gradient-to-br from-white/5 to-transparent rounded-[3rem] p-8 border border-white/5 relative group">
                <h3 className="text-2xl font-bold mb-4 flex items-center">
                  <Sparkles className="mr-3 text-blue-400" size={24} />
                  AI Analysis: {planet.name}
                </h3>
                <div className="space-y-6">
                  <div className="bg-black/40 p-6 rounded-2xl border-l-4 border-blue-500">
                    <span className="block text-[10px] font-black text-blue-500 uppercase tracking-[0.2em] mb-2">Life Viability</span>
                    <p className="text-blue-100/80 leading-relaxed font-medium">{data?.lifeStatus}</p>
                  </div>
                  <div>
                    <span className="block text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-4">Planetary Facts</span>
                    <ul className="grid sm:grid-cols-1 gap-4">
                      {data?.facts.map((fact, i) => (
                        <li key={i} className="flex items-start bg-white/5 p-4 rounded-xl border border-white/5">
                          <span className="w-6 h-6 rounded-lg bg-blue-600/20 text-blue-400 flex items-center justify-center text-[10px] font-black mr-4 mt-1 flex-shrink-0">{i + 1}</span>
                          <span className="text-sm text-gray-300 leading-relaxed">{fact}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-[#050508] rounded-[3rem] border border-white/5 flex flex-col h-[500px] shadow-2xl overflow-hidden">
                <div className="bg-white/5 p-6 border-b border-white/5 flex justify-between items-center">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <h4 className="font-black text-xs uppercase tracking-[0.3em] text-gray-400">Ship's Computer: Astra</h4>
                  </div>
                </div>
                <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
                  {chatHistory.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center opacity-30 space-y-4">
                      <Info size={40} />
                      <p className="max-w-xs text-sm italic font-medium">Ask me anything about {planet.name}'s characteristics.</p>
                    </div>
                  ) : (
                    chatHistory.map((msg, i) => (
                      <div key={i} className="space-y-4 animate-fade-in">
                        <div className="flex justify-end"><div className="bg-blue-600 text-white px-5 py-3 rounded-2xl rounded-tr-none text-sm font-bold max-w-[85%]">{msg.q}</div></div>
                        <div className="flex justify-start"><div className="bg-white/5 border border-white/10 text-gray-200 px-5 py-4 rounded-2xl rounded-tl-none text-sm leading-relaxed max-w-[95%]">{msg.a}</div></div>
                      </div>
                    ))
                  )}
                  {asking && <div className="text-xs font-mono text-blue-400/60 animate-pulse">ASTRA IS COMPUTING...</div>}
                </div>
                <form onSubmit={handleAsk} className="p-4 bg-white/5 border-t border-white/5">
                  <div className="relative">
                    <input type="text" value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="Interrogate database..." className="w-full bg-black border border-white/10 rounded-2xl py-4 px-6 pr-14 text-sm focus:outline-none focus:border-blue-500" />
                    <button type="submit" disabled={asking || !question.trim()} aria-label="Send question" title="Send question" className="absolute right-2 top-2 bottom-2 bg-blue-600 w-10 h-10 rounded-xl flex items-center justify-center disabled:opacity-20"><Send size={18} /></button>
                  </div>
                </form>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default PlanetDetail;