export enum ViewState {
  HOME = 'HOME',
  MISSION_HANDBOOK = 'MISSION_HANDBOOK',
  PLANET_DETAIL = 'PLANET_DETAIL',
  QUIZ = 'QUIZ',
  PLANET_QUIZ = 'PLANET_QUIZ',
  ORBIT_GAME = 'ORBIT_GAME',
  MEMORY_MATCH = 'MEMORY_MATCH',
  BADGES = 'BADGES',
}

export interface MissionObjective {
  id: string;
  text: string;
  isComplete: boolean;
  type: 'visit' | 'quiz' | 'ask' | 'game';
  target?: string;
}

export interface Planet {
  id: string;
  name: string;
  color: string;
  size: string; // Visual UI size
  realSizeScale: number; // For scale comparison (Earth = 1)
  orbitSpeed: number;
  orbitDistance: number;
  description: string;
  gradient: string;
  textureUrl: string;
  distanceText: string;
  yearLength: string;
  moons: number;
  temperatureAvg: string;
  hasRings?: boolean;
  type: 'terrestrial' | 'gas' | 'ice';
}

export interface PlanetData {
  temperatureC: string;
  temperatureF: string;
  distanceSun: string;
  distanceEarth: string;
  lifeStatus: string;
  sunImpact: string;
  facts: string[];
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earned: boolean;
}

export interface UserProgress {
  planetsExplored: string[];
  questionsAsked: number;
  quizScore: number;
  orbitGameWon: boolean;
  badges: string[];
  completedObjectives: string[];
}

export interface ConstellationQuestion {
  id: number;
  name: string;
  shapeDescription: string;
  options: string[];
  correctAnswer: string;
  starCoordinates: {x: number, y: number}[];
}