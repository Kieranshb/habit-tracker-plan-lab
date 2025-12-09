import type { Habit } from '../types/habit';
import { isCompletedToday, calculateStreak } from '../utils/streak';

interface HabitItemProps {
  habit: Habit;
  onToggle: (habitId: string) => void;
}

export const HabitItem = ({ habit, onToggle }: HabitItemProps) => {
  const completed = isCompletedToday(habit);
  const streak = calculateStreak(habit);

  return (
    <div className="habit-item">
      <label className="habit-checkbox-label">
        <input
          type="checkbox"
          checked={completed}
          onChange={() => onToggle(habit.id)}
          className="habit-checkbox"
        />
        <span className="habit-name">{habit.name}</span>
      </label>
      <div className="habit-streak">
        {streak > 0 ? (
          <span className="streak-badge">
            🔥 {streak} {streak === 1 ? 'day' : 'days'}
          </span>
        ) : (
          <span className="streak-badge no-streak">No streak</span>
        )}
      </div>
    </div>
  );
};

