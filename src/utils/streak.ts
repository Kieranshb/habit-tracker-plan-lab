import type { Habit } from '../types/habit';

/**
 * Calculate the current streak for a habit
 * A streak is consecutive days where the habit was completed, ending today or yesterday
 */
export const calculateStreak = (habit: Habit): number => {
  if (habit.completedDates.length === 0) return 0;

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayStr = formatDate(today);

  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = formatDate(yesterday);

  // Sort dates in descending order (most recent first)
  const sortedDates = [...habit.completedDates]
    .map((dateStr) => new Date(dateStr))
    .sort((a, b) => b.getTime() - a.getTime())
    .map((date) => formatDate(date));

  // If the most recent completion is not today or yesterday, streak is 0
  if (sortedDates[0] !== todayStr && sortedDates[0] !== yesterdayStr) {
    return 0;
  }

  // Count consecutive days starting from the most recent
  let streak = 0;
  let currentDate = new Date(sortedDates[0]);
  currentDate.setHours(0, 0, 0, 0);

  for (const dateStr of sortedDates) {
    const checkDate = new Date(dateStr);
    checkDate.setHours(0, 0, 0, 0);
    const checkDateStr = formatDate(checkDate);

    if (checkDateStr === formatDate(currentDate)) {
      streak++;
      currentDate.setDate(currentDate.getDate() - 1);
    } else {
      break;
    }
  }

  return streak;
};

/**
 * Format a Date object to YYYY-MM-DD string
 */
export const formatDate = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

/**
 * Check if a habit is completed for today
 */
export const isCompletedToday = (habit: Habit): boolean => {
  const todayStr = formatDate(new Date());
  return habit.completedDates.includes(todayStr);
};

