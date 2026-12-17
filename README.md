# PULSE Fitness App

A responsive purple-and-black fitness dashboard for desktop and mobile, built with React + Vite.

## Features
- Responsive desktop sidebar and mobile bottom navigation
- Overview dashboard with activity metrics and weekly chart
- Workout library with categories and start actions
- Nutrition tracker with meal completion controls
- Progress dashboard with activity trend and achievements
- Community and settings placeholder screens
- Search field, notifications, toast feedback, and interactive controls

## Run locally
1. Install Node.js (LTS).
2. Extract this ZIP and open the `pulse_fitness_app` folder in VS Code.
3. Open the VS Code terminal in this folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Production build
```bash
npm run build
npm run preview
```

## Customize
- Edit screens and interactions in `src/App.jsx`.
- Change colors, layout, and responsive breakpoints in `src/styles.css`.
- Replace the sample metrics and meal/workout data with your API or backend.

This is a frontend demo. Authentication, database persistence, real workout media, and nutrition APIs are not connected yet.
