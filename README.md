# Creative Workspace Dashboard

This project implements a full-stack user dashboard that surfaces plan and credit information, recent activity, and a gallery of generated/uploaded assets. It is built with an Express.js server, a SQLite database, and a lightweight static front-end powered by modern browser APIs.

## Getting started

1. Install dependencies

```bash
npm install
```

2. Start the server

```bash
npm run dev
```

The server boots on [http://localhost:3000](http://localhost:3000) by default. On first run the SQLite database will be created and seeded automatically with sample data and media assets.

## Features

- **Plan and credit summary** with animated progress, remaining balance, and renewal information.
- **Recent activity feed** rendered as a reusable table component with pagination controls and empty states.
- **Asset gallery** backed by database data, supporting loading skeletons, infinite scroll, load-more pagination, and contextual empty states.
- **Job history modal** that surfaces processing events for each asset.
- **Direct downloads** of processed images via the API.
- Reusable UI primitives for cards, tables, skeletons, notifications, and empty states.

## Project structure

```
server/
  assets/processed/       # Seeded SVG assets available for download
  data/                   # Generated SQLite database
  db.js                   # Database initialisation and seeding
  index.js                # Express server with API routes
public/
  index.html              # Dashboard shell
  styles/main.css         # Global styling and component CSS
  scripts/                # Modular front-end logic and UI components
```

## Scripts

- `npm run dev` - start the Express server locally in development mode.
- `npm start` - run the Express server (production mode).

## Notes

- The API responses are intentionally static for demo purposes, but the data model is ready for extension.
- Assets are served from `server/assets/processed` and seeded into the SQLite database for immediate use.
