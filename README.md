# Habit Tracker

A simple, local React + TypeScript single-page application for tracking daily habits with visual streak counters.

## Description

This is a lightweight habit tracker that helps users build consistent daily habits through simple tracking and visual progress indicators. Built as an MVP-focused project to practice planning, guidelines, rules, hooks, and MCP integration with Cursor.

## Features

- ✅ Add and track daily habits
- ✅ Mark habits as complete for today
- ✅ Visual streak counter (🔥 days)
- ✅ Simple dashboard showing today's habits
- ✅ Mobile responsive design
- ✅ LocalStorage persistence (data survives page refreshes)

## Tech Stack

- React 18
- TypeScript
- Vite
- CSS (no frameworks)
- LocalStorage for persistence

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd habit-tracker-plan-lab
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to the URL shown in the terminal (typically `http://localhost:5173`)

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
habit-tracker-plan-lab/
├── .cursor/
│   ├── plans/
│   │   └── habit-tracker-mvp.md    # MVP plan with phases
│   ├── rules/
│   │   └── habit-tracker.mdc       # Project rules
│   └── hooks/
│       └── complete-phase.js        # Phase completion hook
├── rules/
│   └── anti-pitfall-guidelines.mdc  # Planning guidelines
├── src/
│   ├── components/                  # React components
│   ├── types/                       # TypeScript types
│   ├── utils/                       # Utility functions
│   └── App.tsx                      # Main app component
└── README.md
```

## Usage

1. **Add a Habit**: Type a habit name in the input field and click "Add Habit"
2. **Complete a Habit**: Check the checkbox next to a habit to mark it complete for today
3. **View Streaks**: See your current streak count displayed next to each habit (🔥 icon)
4. **Track Progress**: Your habits and completion data are automatically saved to localStorage

## Development Notes

This project follows MVP-first principles and uses:
- **Guidelines**: `@anti-pitfall-guidelines` for planning
- **Rules**: Project-specific rules in `.cursor/rules/`
- **Hooks**: Phase completion workflow in `.cursor/hooks/`
- **Plans**: Structured MVP plan in `.cursor/plans/`

## License

This project is created for educational purposes as part of the Cursor Fundamentals course.

