
export enum Screen {
  HOME = 'HOME',
  SCAN_RESULT = 'SCAN_RESULT',
  EXPLORE = 'EXPLORE',
  DATE_DETAIL = 'DATE_DETAIL',
  MAP_VISIT = 'MAP_VISIT',
  AUTH = 'AUTH',
  AVATAR_QUIZ = 'AVATAR_QUIZ',
  BOOKING = 'BOOKING',
  POST_VISIT = 'POST_VISIT',
  GAMIFICATION = 'GAMIFICATION',
  CHALLENGE = 'CHALLENGE',
  SETTINGS = 'SETTINGS',
  PRIVACY_POLICY = 'PRIVACY_POLICY',
  SUBSCRIPTION = 'SUBSCRIPTION',
  TERMS_OF_USE = 'TERMS_OF_USE',
  PREMIUM_RECIPES = 'PREMIUM_RECIPES',
  SUPPORT_FAQ = 'SUPPORT_FAQ',
  ADOPT_TREE = 'ADOPT_TREE'
}

export interface DateSpecies {
  id: string;
  name: string;
  arabicName: string;
  description: string;
  origin: string;
  nutrition: {
    calories: string;
    fiber: string;
    sugar: string;
    potassium: string;
  };
  recipes: string[];
  history: string;
  image: string;
  characteristics: {
    taste: string;
    tree: string;
    environment: string;
    texture: string;
  };
  avatarChar: {
    emoji: string;
    title: string;
    image?: any;
  };
}

export interface Farm {
  id: string;
  name: string;
  emirate: string;
  distance: number;
  coordinates: { lat: number; lng: number };
  image: string;
  availability: string[];
}

export interface User {
  uid?: string;
  username: string;
  email?: string;
  isPremium?: boolean;
  isAuthenticated: boolean;
  points: number;
  level: number;
  avatarType?: string;
  completedLevels?: number[];
  favoriteDates?: string[];
  favoriteFarms?: string[];
  language: 'EN' | 'AR';
  theme: 'Light' | 'Dark' | 'Sepia';
}

export interface QuizQuestion {
  id: number;
  text: string;
  options: { text: string; value: string }[];
}
