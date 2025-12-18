export enum ViewState {
  AUTH = 'AUTH',
  PROFILE_SETUP = 'PROFILE_SETUP',
  DASHBOARD = 'DASHBOARD',
  RECIPE_DETAIL = 'RECIPE_DETAIL',
  GAME = 'GAME',
  PROFILE_VIEW = 'PROFILE_VIEW',
  CHALLENGES = 'CHALLENGES'
}

export interface User {
  name: string;
  email: string;
  avatar: string;
  points: number;
  preferences: string[];
  unlockedRecipes: string[];
  badges: string[];
  completedChallenges: string[];
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  type: 'Daily' | 'Weekly';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  points: number;
  image: string;
  expiresIn: string;
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  category: string;
  image: string; // Updated from imageSeed to specific image URL
  difficulty: 'Easy' | 'Medium' | 'Hard';
  time: string;
  isPremium: boolean;
  cost: number;
  ingredients?: string[];
  instructions?: string[];
  calories?: number;
}

export interface GameResult {
  score: number;
  pointsEarned: number;
}