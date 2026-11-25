# Will Donation NGO — Frontend

Frontend web application for **Will Donation NGO**, built with React, Vite, and Tailwind CSS.

## Tech Stack

- **React** (v19)
- **Vite** (v8)
- **Tailwind CSS** (v4 via `@tailwindcss/vite`)
- **ESLint**

## Getting Started

```bash
npm install
npm run dev
```

## Available Scripts

- `npm run dev` — Start the local development server
- `npm run build` — Build the production bundle
- `npm run preview` — Preview the production build locally
- `npm run lint` — Run ESLint checks

## Project Structure

```text
public/               Static public assets served as-is
src/
├── assets/           Images, icons, and media assets
├── components/
│   ├── common/       Reusable UI primitives (buttons, cards, modals)
│   └── layout/       Shared layout components (header, footer, navbar)
├── constants/        App-wide constants and configuration
├── hooks/            Custom React hooks
├── layouts/          Page wrapper layouts
├── pages/            Page-level components
├── services/         API clients and external service integrations
├── utils/            Shared helper and formatting functions
├── App.jsx           Root application component
├── index.css         Global styles and Tailwind CSS entry
└── main.jsx          Application mount point
```
