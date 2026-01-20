import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { ViewState, Planet, UserProgress, MissionObjective } from './types';
import { INITIAL_BADGES } from './constants';
import { getProgress, updateBadgeProgress } from './services/storageService';
import StarField from './components/StarField';
import SolarSystem from './components/SolarSystem';
import PlanetDetail from './components/PlanetDetail';
import ConstellationQuiz from './components/ConstellationQuiz';
import PlanetQuiz from './components/PlanetQuiz';
import OrbitGame from './components/OrbitGame';
import MemoryMatch from './components/MemoryMatch';
import MissionHandbook from './components/MissionHandbook';
import SoundController from './components/SoundController';
import MissionControl from './components/MissionControl';
import { Trophy, Compass, Star, Rocket, Volume2, VolumeX, Gamepad2, Brain, BookOpen } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>(ViewState.MISSION_HANDBOOK);
  const [selectedPlanet, setSelectedPlanet] = useState<Planet | null>(null);
  const [progress, setProgress] = useState<UserProgress>(getProgress());
  const [notification, setNotification] = useState<string | null>(null);
  const [muted, setMuted] = useState(true);

  const missionObjectives: MissionObjective[] = useMemo(() => [
    { id: '1', text: 'Visit the Red Planet (Mars)', isComplete: progress.planetsExplored.includes('mars'), type: 'visit', target: 'mars' },
    { id: '2', text: 'Ask AI about Venusian heat', isComplete: progress.questionsAsked >= 1, type: 'ask' },
    { id: '3', text: 'Scan a Gas Giant (Jupiter or Saturn)', isComplete: progress.planetsExplored.includes('jupiter') || progress.planetsExplored.includes('saturn'), type: 'visit' },
    { id: '4', text: 'Correct the Solar Orbit', isComplete: progress.orbitGameWon, type: 'game' },
    { id: '5', text: 'Identify a Star Pattern', isComplete: progress.quizScore > 0, type: 'quiz' },
  ], [progress]);

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const handlePlanetSelect = (planet: Planet) => {
    setSelectedPlanet(planet);
    setView(ViewState.PLANET_DETAIL);
  };

  const handleDataLoaded = useCallback(() => {
    if (selectedPlanet) {
      setProgress(prev => {
        const { newProgress, newBadge } = updateBadgeProgress(prev, { type: 'EXPLORE_PLANET', payload: selectedPlanet.id });
        if (newBadge) {
          setTimeout(() => showNotification(`Badge Unlocked: ${INITIAL_BADGES.find(b => b.id === newBadge)?.name}!`), 0);
        }
        return newProgress;
      });
    }
  }, [selectedPlanet]);

  const handleQuestionAsked = useCallback(() => {
    setProgress(prev => {
      const { newProgress, newBadge } = updateBadgeProgress(prev, { type: 'ASK_QUESTION' });
      if (newBadge) {
        setTimeout(() => showNotification(`Badge Unlocked: Question Asker!`), 0);
      }
      return newProgress;
    });
  }, []);

  const handleQuizComplete = useCallback((score: number) => {
    setProgress(prev => {
      const { newProgress, newBadge } = updateBadgeProgress(prev, { type: 'COMPLETE_QUIZ', payload: score });
      if (newBadge) {
        setTimeout(() => showNotification(`Badge Unlocked: Star Detective!`), 0);
      }
      return newProgress;
    });
  }, []);

  const handleOrbitWin = useCallback(() => {
    setProgress(prev => {
      const { newProgress, newBadge } = updateBadgeProgress(prev, { type: 'WIN_ORBIT' });
      if (newBadge) {
        setTimeout(() => showNotification(`Badge Unlocked: Orbit Master!`), 0);
      }
      return newProgress;
    });
  }, []);

  const renderContent = () => {
    switch (view) {
      case ViewState.MISSION_HANDBOOK:
        return <MissionHandbook onNavigate={(v) => setView(v)} />;
      case ViewState.HOME:
        return (
          <div className="flex flex-col lg:flex-row gap-8 items-start">
            <MissionControl objectives={missionObjectives} />
            <div className="flex-1 w-full">
              <SolarSystem onPlanetSelect={handlePlanetSelect} exploredPlanets={progress.planetsExplored} />
            </div>
          </div>
        );
      case ViewState.PLANET_DETAIL:
        return selectedPlanet ? (
          <PlanetDetail planet={selectedPlanet} onBack={() => setView(ViewState.HOME)} onQuestionAsked={handleQuestionAsked} onDataLoaded={handleDataLoaded} />
        ) : null;
      case ViewState.QUIZ:
        return <ConstellationQuiz onComplete={handleQuizComplete} onHome={() => setView(ViewState.HOME)} />;
      case ViewState.PLANET_QUIZ:
        return <PlanetQuiz onComplete={handleQuizComplete} onHome={() => setView(ViewState.HOME)} />;
      case ViewState.ORBIT_GAME:
        return <OrbitGame onWin={handleOrbitWin} onHome={() => setView(ViewState.HOME)} />;
      case ViewState.MEMORY_MATCH:
        return <MemoryMatch onHome={() => setView(ViewState.HOME)} />;
      case ViewState.BADGES:
        return (
          <div className="max-w-4xl mx-auto p-6 animate-fade-in">
            <h2 className="text-3xl font-bold mb-8 text-center text-yellow-400 uppercase tracking-widest">Mission Achievements</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {INITIAL_BADGES.map(badge => {
                const isEarned = progress.badges.includes(badge.id);
                return (
                  <div key={badge.id} className={`p-6 rounded-3xl border transition-all duration-500 ${isEarned ? 'bg-gradient-to-br from-yellow-900/40 to-yellow-600/10 border-yellow-500 shadow-[0_0_20px_rgba(234,179,8,0.1)]' : 'bg-gray-800/30 border-gray-700 grayscale opacity-40'}`}>
                    <div className="text-4xl mb-4 transform hover:scale-110 transition-transform cursor-default">{badge.icon}</div>
                    <h3 className="text-xl font-bold mb-2">{badge.name}</h3>
                    <p className="text-sm text-gray-400">{badge.description}</p>
                    {isEarned && <div className="mt-4 text-xs font-bold text-yellow-400 uppercase tracking-widest flex items-center"><Trophy size={12} className="mr-2" /> Unlocked</div>}
                  </div>
                )
              })}
            </div>
            <button onClick={() => setView(ViewState.HOME)} className="mt-12 mx-auto block bg-blue-600 hover:bg-blue-500 px-8 py-3 rounded-full font-bold transition-all shadow-lg">Back to Mission Control</button>
          </div>
        );
      default:
        return <div>Unknown Signal</div>;
    }
  };

  return (
    <div className="min-h-screen relative text-gray-100 flex flex-col overflow-x-hidden">
      <StarField />
      <SoundController muted={muted} />

      <nav className="bg-black/40 backdrop-blur-xl border-b border-white/10 p-2 md:p-4 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2 md:gap-4">
          <div className="flex items-center space-x-2 md:space-x-3 cursor-pointer group" onClick={() => setView(ViewState.MISSION_HANDBOOK)}>
            <div className="bg-blue-600 p-2 rounded-xl group-hover:rotate-12 transition-transform shadow-lg shadow-blue-600/30"><Rocket size={20} aria-hidden="true" /></div>
            <span className="hidden sm:inline text-lg md:text-xl font-bold tracking-tight bg-gradient-to-r from-white to-blue-300 bg-clip-text text-transparent">Cosmic Explorer</span>
          </div>

          <div className="flex items-center space-x-1">
            <button onClick={() => setMuted(!muted)} title={muted ? "Unmute Sound" : "Mute Sound"} aria-label={muted ? "Unmute sound" : "Mute sound"} className={`p-2 md:p-2.5 rounded-xl transition-all min-w-[40px] min-h-[40px] md:min-w-[44px] md:min-h-[44px] flex items-center justify-center ${muted ? 'bg-gray-800 text-gray-400' : 'bg-blue-500/20 text-blue-300 border border-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.3)]'}`}>
              {muted ? <VolumeX size={18} aria-hidden="true" /> : <Volume2 size={18} aria-hidden="true" />}
            </button>
            <div className="w-px h-5 md:h-6 bg-white/10 mx-1 md:mx-2"></div>
            <button onClick={() => setView(ViewState.MISSION_HANDBOOK)} aria-label="Handbook" className={`p-2 md:p-2.5 rounded-xl min-w-[40px] min-h-[40px] md:min-w-[44px] md:min-h-[44px] flex items-center justify-center ${view === ViewState.MISSION_HANDBOOK ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-400 hover:bg-white/10'}`} title="Handbook"><BookOpen size={18} aria-hidden="true" /></button>
            <button onClick={() => setView(ViewState.HOME)} aria-label="Solar System" className={`p-2 md:p-2.5 rounded-xl min-w-[40px] min-h-[40px] md:min-w-[44px] md:min-h-[44px] flex items-center justify-center ${view === ViewState.HOME ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-400 hover:bg-white/10'}`} title="Solar System"><Compass size={18} aria-hidden="true" /></button>
            <button onClick={() => setView(ViewState.MEMORY_MATCH)} aria-label="Memory Match" className={`p-2 md:p-2.5 rounded-xl min-w-[40px] min-h-[40px] md:min-w-[44px] md:min-h-[44px] flex items-center justify-center ${view === ViewState.MEMORY_MATCH ? 'bg-indigo-600 text-white shadow-lg' : 'text-gray-400 hover:bg-white/10'}`} title="Memory Match"><Brain size={18} aria-hidden="true" /></button>
            <button onClick={() => setView(ViewState.ORBIT_GAME)} aria-label="Orbit Challenge" className={`p-2 md:p-2.5 rounded-xl min-w-[40px] min-h-[40px] md:min-w-[44px] md:min-h-[44px] flex items-center justify-center ${view === ViewState.ORBIT_GAME ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-400 hover:bg-white/10'}`} title="Orbit Challenge"><Gamepad2 size={18} aria-hidden="true" /></button>
            <button onClick={() => setView(ViewState.QUIZ)} aria-label="Constellation Quiz" className={`p-2 md:p-2.5 rounded-xl min-w-[40px] min-h-[40px] md:min-w-[44px] md:min-h-[44px] flex items-center justify-center ${view === ViewState.QUIZ ? 'bg-purple-600 text-white shadow-lg' : 'text-gray-400 hover:bg-white/10'}`} title="Constellation Quiz"><Star size={18} aria-hidden="true" /></button>
            <button onClick={() => setView(ViewState.BADGES)} aria-label="Badges" className={`flex items-center space-x-1 md:space-x-2 p-2 md:p-2.5 rounded-xl min-h-[40px] md:min-h-[44px] ${view === ViewState.BADGES ? 'bg-yellow-600 text-white shadow-lg' : 'text-gray-400 hover:bg-white/10'}`} title="Badges">
              <Trophy size={18} aria-hidden="true" /> <span className="text-xs font-mono">{progress.badges.length}</span>
            </button>
          </div>
        </div>
      </nav>

      <main className="flex-grow relative z-10 p-4 md:p-8">
        {renderContent()}
      </main>

      {notification && (
        <div className="fixed bottom-12 left-1/2 transform -translate-x-1/2 bg-yellow-500 text-black px-8 py-4 rounded-3xl font-bold shadow-2xl animate-bounce z-[100] flex items-center">
          <Trophy className="mr-3" size={24} /> {notification}
        </div>
      )}

      <footer className="bg-black/60 border-t border-white/5 py-8 text-center text-gray-500 text-sm backdrop-blur-md">
        <p className="font-medium">Created by Kayden Pannell • 6th Grade STEM Project</p>
      </footer>
    </div>
  );
};

export default App;