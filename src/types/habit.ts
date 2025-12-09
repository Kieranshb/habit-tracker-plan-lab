export interface Habit {
  id: string;
  name: string;
  completedDates: string[]; // Array of date strings in YYYY-MM-DD format
  createdAt: string; // ISO date string
}

export type HabitStorage = Habit[];

