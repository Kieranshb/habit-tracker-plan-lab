import { useState, useEffect } from 'react';
import type { Habit } from './types/habit';
import { loadHabits, saveHabits } from './utils/storage';
import { formatDate } from './utils/streak';
import { AddHabit } from './components/AddHabit';
import { HabitList } from './components/HabitList';
import './App.css';

function App() {
  const [habits, setHabits] = useState<Habit[]>([]);

  // Load habits from localStorage on mount
  useEffect(() => {
    const loadedHabits = loadHabits();
    setHabits(loadedHabits);
  }, []);

  // Save habits to localStorage whenever they change
  useEffect(() => {
    saveHabits(habits);
  }, [habits]);

  const handleAddHabit = (newHabit: Habit) => {
    setHabits((prev) => [...prev, newHabit]);
  };

  const handleToggleHabit = (habitId: string) => {
    setHabits((prev) =>
      prev.map((habit) => {
        if (habit.id !== habitId) return habit;

        const todayStr = formatDate(new Date());
        const isCompleted = habit.completedDates.includes(todayStr);

        if (isCompleted) {
          // Remove today's completion
          return {
            ...habit,
            completedDates: habit.completedDates.filter((date) => date !== todayStr),
          };
        } else {
          // Add today's completion
          return {
            ...habit,
            completedDates: [...habit.completedDates, todayStr],
          };
        }
      })
    );
  };

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="app">
      <header className="app-header">
        <h1>Habit Tracker</h1>
        <p className="today-date">{today}</p>
      </header>
      <main className="app-main">
        <AddHabit onAdd={handleAddHabit} />
        <HabitList habits={habits} onToggle={handleToggleHabit} />
      </main>
    </div>
  );
}

export default App;

