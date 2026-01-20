import React from 'react';
import { MissionObjective } from '../types';
import { CheckCircle2, Circle, Terminal, ChevronRight, Activity } from 'lucide-react';

interface MissionControlProps {
  objectives: MissionObjective[];
}

const MissionControl: React.FC<MissionControlProps> = ({ objectives }) => {
  const completedCount = objectives.filter(o => o.isComplete).length;
  const progress = (completedCount / objectives.length) * 100;

  return (
    <div className="bg-[#0A0A0F]/80 backdrop-blur-2xl border border-white/5 rounded-[2.5rem] p-8 w-full lg:w-80 shadow-2xl animate-fade-in self-start lg:sticky lg:top-32">
      {/* HUD Header */}
      <div className="flex items-center justify-between mb-8 border-b border-white/5 pb-4">
        <div className="flex items-center space-x-3">
            <Activity className="text-blue-500 animate-pulse" size={18} />
            <h3 className="font-black text-gray-400 uppercase tracking-[0.3em] text-[10px]">Mission Log</h3>
        </div>
        <div className="bg-blue-500/10 text-blue-400 text-[9px] font-mono px-2 py-0.5 rounded border border-blue-500/20">
            v1.0.4-BETA
        </div>
      </div>

      {/* Progress Visualization */}
      <div className="mb-10 text-center">
        <div className="relative inline-block">
            {/* Circular Progress Ring (Stylized) */}
            <svg className="w-32 h-32 transform -rotate-90">
                <circle
                    cx="64" cy="64" r="58"
                    stroke="currentColor" strokeWidth="4"
                    fill="transparent"
                    className="text-white/5"
                />
                <circle
                    cx="64" cy="64" r="58"
                    stroke="currentColor" strokeWidth="4"
                    fill="transparent"
                    strokeDasharray={364.4}
                    strokeDashoffset={364.4 - (364.4 * progress) / 100}
                    className="text-blue-500 transition-all duration-1000 ease-out"
                />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-black text-white tracking-tighter tabular-nums">{Math.round(progress)}%</span>
                <span className="text-[8px] font-bold text-gray-500 uppercase tracking-widest">Complete</span>
            </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="text-[10px] font-bold text-blue-400 uppercase tracking-widest flex items-center">
            <Terminal size={12} className="mr-2" />
            Objectives Required
        </div>
        
        <ul className="space-y-4">
            {objectives.map((obj) => (
            <li 
                key={obj.id} 
                className={`flex items-start space-x-4 transition-all duration-500 group ${obj.isComplete ? 'opacity-30' : 'opacity-100'}`}
            >
                <div className="mt-1">
                {obj.isComplete ? (
                    <div className="bg-green-500/20 p-1 rounded-md">
                        <CheckCircle2 className="text-green-500" size={14} />
                    </div>
                ) : (
                    <div className="relative">
                        <div className="w-5 h-5 rounded-md border border-blue-500/30 flex items-center justify-center bg-blue-500/5 group-hover:border-blue-500 transition-colors">
                            <div className="w-1 h-1 bg-blue-400 rounded-full"></div>
                        </div>
                    </div>
                )}
                </div>
                <div>
                <p className={`text-xs font-bold leading-tight tracking-tight ${obj.isComplete ? 'line-through text-gray-500' : 'text-gray-100'}`}>
                    {obj.text}
                </p>
                {!obj.isComplete && (
                    <div className="flex items-center text-[8px] text-blue-500/60 mt-1 uppercase tracking-widest font-black">
                    <ChevronRight size={10} className="mr-1" />
                    Pending Analysis
                    </div>
                )}
                </div>
            </li>
            ))}
        </ul>
      </div>

      {progress === 100 && (
        <div className="mt-10 p-5 bg-green-500/5 border border-green-500/20 rounded-2xl text-center shadow-inner overflow-hidden relative">
            <div className="absolute inset-0 bg-green-500/10 blur-xl"></div>
            <p className="text-green-400 text-[10px] font-black uppercase tracking-[0.4em] relative z-10 animate-pulse">Orbit Achieved</p>
        </div>
      )}
    </div>
  );
};

export default MissionControl;