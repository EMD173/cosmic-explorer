import React, { useState } from 'react';
import { ViewState } from '../types';
import {
  Rocket, Compass, Brain,
  Gamepad2, Star, Trophy,
  ChevronRight, BookOpen, Terminal,
  Info, MousePointer2, GraduationCap,
  Cpu
} from 'lucide-react';

interface MissionHandbookProps {
  onNavigate: (view: ViewState) => void;
}

const MissionHandbook: React.FC<MissionHandbookProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState<'MISSIONS' | 'STEM_GOALS' | 'CREDITS'>('MISSIONS');

  const sections = [
    {
      title: "Solar System Simulator",
      icon: <Compass className="text-blue-400" />,
      desc: "An interactive map of our neighborhood. Compare planet sizes and view orbital paths.",
      view: ViewState.HOME,
      controls: "Tap to select planets. Pinch to zoom.",
      learning: "Scale, distance from Sun, and planetary characteristics.",
      label: "EXPLORATION"
    },
    {
      title: "Planet Order",
      icon: <Gamepad2 className="text-green-400" />,
      desc: "The orbits are scrambled! Reorganize the planets in their correct sequence.",
      view: ViewState.ORBIT_GAME,
      controls: "Tap Up/Down arrows to swap planet positions.",
      learning: "Sequential order of planets from the Sun.",
      label: "LOGIC"
    },
    {
      title: "Cosmic Memory",
      icon: <Brain className="text-indigo-400" />,
      desc: "Sync your memory banks by matching pairs of identical planets.",
      view: ViewState.MEMORY_MATCH,
      controls: "Tap cards to flip and find matches.",
      learning: "Visual identification of planetary textures and colors.",
      label: "MEMORY"
    },
    {
      title: "Star Detective",
      icon: <Star className="text-purple-400" />,
      desc: "Identify constellations based on their star patterns and ancient myths.",
      view: ViewState.QUIZ,
      controls: "Tap to select your answer.",
      learning: "Constellation names, shapes, and historical lore.",
      label: "ASTRONOMY"
    }
  ];

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8 animate-fade-in relative pb-24">
      {/* Table of Contents Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center space-x-3 bg-blue-500/10 border border-blue-500/20 px-6 py-2 rounded-full mb-6">
          <Cpu size={16} className="text-blue-400 animate-pulse" />
          <span className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-300">Mission Manual // Pilot Dossier v1.5</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-white mb-4">Handbook</h1>
        <p className="text-gray-400 max-w-xl mx-auto font-medium text-lg leading-relaxed">
          Everything you need to know about the <span className="text-blue-400">Cosmic Explorer</span> STEM Simulator.
        </p>
      </div>

      {/* TOC Tabs */}
      <div className="flex justify-center space-x-4 mb-12">
        {(['MISSIONS', 'STEM_GOALS', 'CREDITS'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-2 rounded-xl font-bold uppercase tracking-widest text-xs transition-all border ${activeTab === tab
                ? 'bg-blue-600 border-blue-400 text-white shadow-[0_0_20px_rgba(59,130,246,0.3)]'
                : 'bg-white/5 border-white/10 text-gray-500 hover:text-gray-300'
              }`}
          >
            {tab.replace('_', ' ')}
          </button>
        ))}
      </div>

      {activeTab === 'MISSIONS' && (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sections.map((section, idx) => (
            <div
              key={idx}
              className="group relative bg-[#0A0A0F]/90 backdrop-blur-xl border border-white/5 rounded-[2.5rem] p-8 hover:border-blue-500/40 transition-all flex flex-col h-full shadow-2xl"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="p-4 bg-white/5 rounded-2xl group-hover:bg-blue-600/10 transition-colors">
                  {React.cloneElement(section.icon as React.ReactElement<any>, { size: 32 })}
                </div>
                <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest bg-white/5 px-2 py-1 rounded border border-white/5">
                  {section.label}
                </span>
              </div>

              <h3 className="text-2xl font-black text-white mb-2 group-hover:text-blue-400 transition-colors">
                {section.title}
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed mb-6 flex-grow">
                {section.desc}
              </p>

              <div className="space-y-3 mb-8">
                <div className="flex items-start space-x-2 text-[10px] font-bold">
                  <MousePointer2 size={12} className="text-blue-500 mt-0.5" />
                  <span className="text-gray-500 uppercase">Input:</span>
                  <span className="text-gray-300">{section.controls}</span>
                </div>
                <div className="flex items-start space-x-2 text-[10px] font-bold">
                  <GraduationCap size={12} className="text-green-500 mt-0.5" />
                  <span className="text-gray-500 uppercase">Goal:</span>
                  <span className="text-gray-300">{section.learning}</span>
                </div>
              </div>

              <button
                onClick={() => onNavigate(section.view)}
                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-black py-4 rounded-2xl flex items-center justify-center space-x-2 transition-all transform active:scale-95 shadow-xl shadow-blue-600/20"
              >
                <span className="uppercase tracking-widest text-sm">Launch</span>
                <ChevronRight size={18} />
              </button>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'STEM_GOALS' && (
        <div className="bg-[#0A0A0F]/80 backdrop-blur-xl border border-white/5 rounded-[3rem] p-10 md:p-16 animate-fade-in shadow-2xl max-w-4xl mx-auto">
          <div className="flex items-center space-x-4 mb-8">
            <GraduationCap size={48} className="text-green-400" />
            <h2 className="text-4xl font-black uppercase tracking-tighter">STEM Learning Objectives</h2>
          </div>
          <div className="space-y-12">
            <section>
              <h4 className="text-xl font-bold text-blue-400 mb-4 flex items-center">
                <div className="w-2 h-8 bg-blue-500 mr-4"></div>
                Astronomy & Physics
              </h4>
              <p className="text-gray-400 leading-loose">
                This project focuses on the 6th-grade Science curriculum regarding Earth's place in the Universe. Students explore the
                <strong> heliocentric model</strong>, identifying the scale of the solar system, the unique properties of terrestrial vs. gas planets,
                and the gravitational influences that dictate orbital periods.
              </p>
            </section>
            <section>
              <h4 className="text-xl font-bold text-indigo-400 mb-4 flex items-center">
                <div className="w-2 h-8 bg-indigo-500 mr-4"></div>
                Technology & Engineering
              </h4>
              <p className="text-gray-400 leading-loose">
                Utilizing modern <span className="text-white">AI (Google Gemini)</span>, this explorer acts as a bridge between scientific data
                and interactive learning. It demonstrates how real-time computation can visualize complex datasets, such as the
                composition of planetary atmospheres or the geometry of constellations.
              </p>
            </section>
          </div>
        </div>
      )}

      {activeTab === 'CREDITS' && (
        <div className="max-w-3xl mx-auto bg-gradient-to-br from-blue-900/20 to-transparent border border-white/10 rounded-[3rem] p-12 text-center animate-fade-in shadow-2xl">
          <div className="w-24 h-24 bg-blue-600 rounded-3xl mx-auto flex items-center justify-center mb-8 shadow-2xl shadow-blue-600/30">
            <Rocket size={48} className="text-white" />
          </div>
          <h2 className="text-4xl font-black uppercase mb-4 tracking-tighter">Project Creator</h2>
          <p className="text-3xl font-bold text-blue-300 mb-2">Kayden Pannell</p>
          <p className="text-gray-500 font-black uppercase tracking-[0.4em] text-sm mb-12">6th Grade STEM Project</p>

          <div className="grid grid-cols-2 gap-4 text-left">
            <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
              <span className="block text-[10px] font-black text-gray-500 uppercase mb-2">Tools Used</span>
              <p className="text-sm font-bold text-gray-300">React, Tailwind CSS, Gemini AI, Lucide Icons</p>
            </div>
            <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
              <span className="block text-[10px] font-black text-gray-500 uppercase mb-2">Build Version</span>
              <p className="text-sm font-bold text-gray-300">v1.5.0-STABLE</p>
            </div>
          </div>

          <p className="mt-12 text-gray-500 text-xs italic">
            "Space is for everyone. Keep exploring, keep questioning, and keep looking up."
          </p>
        </div>
      )}

      <div className="mt-20 text-center text-[10px] font-black text-gray-700 uppercase tracking-[0.8em]">
        End of Handbook // Archive Secure
      </div>
    </div>
  );
};

export default MissionHandbook;