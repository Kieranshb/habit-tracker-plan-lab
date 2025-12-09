import { useState } from 'react';
import type { Habit } from '../types/habit';

interface AddHabitProps {
  onAdd: (habit: Habit) => void;
}

export const AddHabit = ({ onAdd }: AddHabitProps) => {
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      const newHabit: Habit = {
        id: crypto.randomUUID(),
        name: name.trim(),
        completedDates: [],
        createdAt: new Date().toISOString(),
      };
      onAdd(newHabit);
      setName('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="add-habit-form">
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter habit name..."
        className="habit-input"
        maxLength={50}
      />
      <button type="submit" className="add-button">
        Add Habit
      </button>
    </form>
  );
};

