import type { Habit } from '../types/habit';
import { HabitItem } from './HabitItem';

interface HabitListProps {
  habits: Habit[];
  onToggle: (habitId: string) => void;
}

export const HabitList = ({ habits, onToggle }: HabitListProps) => {
  if (habits.length === 0) {
    return (
      <div className="empty-state">
        <p>No habits yet. Add your first habit to get started!</p>
      </div>
    );
  }

  return (
    <div className="habit-list">
      {habits.map((habit) => (
        <HabitItem key={habit.id} habit={habit} onToggle={onToggle} />
      ))}
    </div>
  );
};

