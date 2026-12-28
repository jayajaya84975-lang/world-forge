# WorldForge Frontend

A responsive React + Vite + Tailwind CSS frontend prototype for **WorldForge: Action-Conditioned Generative World Model Simulator**.

## Features
- Responsive dashboard with workspace navigation and summary cards
- Natural-language world prompt composer with prompt suggestions
- Environment, weather, time, seed, quality and simulation-step controls
- World viewport preview with environment-specific visual themes
- Action controls (add river, grow forest, raise terrain, change weather)
- Simulation history with search, status filtering and prompt replay
- Workspace preferences page
- Demo generation flow and responsive mobile navigation

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To create a production build:

```bash
npm run build
npm run preview
```

## Project structure

```text
worldforge-frontend/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── App.jsx
    ├── main.jsx
    └── styles.css
```

## Important integration note

This is a frontend demonstration prototype. The Generate button currently creates a simulated demo result in the browser; it does **not** call a real generative model. Connect the `generate` handler in `src/App.jsx` to your team's backend/API to generate actual worlds. The action buttons currently show an integration notice; connect `applyAction` to the action-conditioned model endpoint. History and preferences are currently held in React state and reset when the page reloads.
