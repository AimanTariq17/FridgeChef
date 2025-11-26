
export enum Language {
  ENGLISH = 'en',
  URDU = 'ur' // Roman Urdu
}

export interface NutritionalInfo {
  calories: string;
  protein: string;
  carbs: string;
  fat: string;
}

export interface RestaurantResult {
  name: string;
  address: string;
  rating?: string;
  uri?: string;
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  ingredients: string[];
  instructions: string[];
  nutrition: NutritionalInfo;
  imageUrl?: string; // Base64 or URL
  language: Language;
  createdAt: number;
  category?: string;
}

export type ViewState = 'HOME' | 'SCAN' | 'LIBRARY' | 'DETAILS';
