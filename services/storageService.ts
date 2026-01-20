
import { UserProgress } from '../types';

const STORAGE_KEY = 'space_explorer_progress_v1';

// Fix: Add missing completedObjectives property to match UserProgress interface
const DEFAULT_PROGRESS: UserProgress = {
  planetsExplored: [],
  questionsAsked: 0,
  quizScore: 0,
  orbitGameWon: false,
  badges: [],
  completedObjectives: [],
};

export const getProgress = (): UserProgress => {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : DEFAULT_PROGRESS;
};

export const saveProgress = (progress: UserProgress) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
};

export const updateBadgeProgress = (
  current: UserProgress,
  action: { type: 'EXPLORE_PLANET' | 'ASK_QUESTION' | 'COMPLETE_QUIZ' | 'WIN_ORBIT'; payload?: any }
): { newProgress: UserProgress; newBadge?: string } => {
  let next = { ...current };
  let newBadgeId: string | undefined;

  switch (action.type) {
    case 'EXPLORE_PLANET':
      if (!next.planetsExplored.includes(action.payload)) {
        next.planetsExplored = [...next.planetsExplored, action.payload];
      }
      // Badge: Solar System Explorer (View all 8)
      // Note: We use 8 for the badge check
      if (next.planetsExplored.length >= 8 && !next.badges.includes('explorer')) {
        next.badges.push('explorer');
        newBadgeId = 'explorer';
      }
      // Badge: Planet Collector (Collect 5)
      if (next.planetsExplored.length >= 5 && !next.badges.includes('collector')) {
        next.badges.push('collector');
        newBadgeId = 'collector';
      }
      break;

    case 'ASK_QUESTION':
      next.questionsAsked += 1;
      if (next.questionsAsked >= 5 && !next.badges.includes('curious')) {
        next.badges.push('curious');
        newBadgeId = 'curious';
      }
      break;

    case 'COMPLETE_QUIZ':
      // payload is score percentage (0-100)
      next.quizScore = Math.max(next.quizScore, action.payload);
      if (action.payload >= 70 && !next.badges.includes('constellation')) {
        next.badges.push('constellation');
        newBadgeId = 'constellation';
      }
      break;
    
    case 'WIN_ORBIT':
        next.orbitGameWon = true;
        if (!next.badges.includes('orbit')) {
            next.badges.push('orbit');
            newBadgeId = 'orbit';
        }
        break;
  }

  saveProgress(next);
  return { newProgress: next, newBadge: newBadgeId };
};
