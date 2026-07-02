export interface UserProfile {
  uid: string;
  email?: string | null;
  displayName?: string | null;
  age?: number;
  weight?: number;
  height?: number;
  goal?: string;
  equipment?: string;
  theme?: 'light' | 'dark';
}

export interface WorkoutPlan {
  title: string;
  summary: string;
  exercises: string[];
}

export interface MealPlan {
  title: string;
  summary: string;
  meals: string[];
}

export interface HabitItem {
  id: string;
  name: string;
  completed: boolean;
}
