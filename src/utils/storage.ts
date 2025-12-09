import type { Habit, HabitStorage } from '../types/habit';

const STORAGE_KEY = 'habit-tracker-habits';

export const loadHabits = (): Habit[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    return JSON.parse(stored) as HabitStorage;
  } catch (error) {
    console.error('Error loading habits from localStorage:', error);
    return [];
  }
};

export const saveHabits = (habits: Habit[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
  } catch (error) {
    console.error('Error saving habits to localStorage:', error);
  }
};

