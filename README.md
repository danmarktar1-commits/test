# NextWave SaaS Starter

Opinionated starter kit for launching a modern SaaS product with Next.js 15 (App Router), TypeScript, and Tailwind CSS. The project ships with polished layouts for marketing and application surfaces, responsive typography, and production-ready tooling (ESLint, Prettier, Husky, and lint-staged).

## Features

- **Next.js 15 + App Router** with a segmented layout architecture for marketing and dashboard routes.
- **Tailwind CSS theme tokens** defining a white/black/purple palette, responsive typography, and global UI primitives.
- **Reusable layout components** including navigation shell, marketing pages, dashboard scaffolding, and call-to-action patterns.
- **Tooling baked in**: ESLint (flat config), Prettier + Tailwind plugin, and Husky/lint-staged pre-commit automation.
- **Environment template** for database, Stripe, S3, and AI provider integrations.

## Getting started

1. Install dependencies

   ```bash
   npm install
   ```

2. Copy the environment template and fill in credentials as needed

   ```bash
   cp .env.example .env.local
   ```

3. Start the development server

   ```bash
   npm run dev
   ```

   The app will be available at [http://localhost:3000](http://localhost:3000).

## Scripts

| Command                | Description                                 |
| ---------------------- | ------------------------------------------- |
| `npm run dev`          | Start the Next.js dev server with Turbopack |
| `npm run build`        | Create an optimized production build        |
| `npm start`            | Run the production server                   |
| `npm run lint`         | Run ESLint across the codebase              |
| `npm run format`       | Format all supported files with Prettier    |
| `npm run format:check` | Check formatting without writing changes    |

## Project structure

```
src/
  app/
    (marketing)/                # Landing, pricing, checkout routes and shell
    (dashboard)/                # Authenticated dashboard shell and routes
  components/
    layout/                     # Header, footer, shell, and container components
    navigation/                 # Top-level & dashboard navigation primitives
  lib/
    utils.ts                    # Shared utilities (e.g. className helper)
public/
  ...                           # Static assets
```

## Tooling & conventions

- **ESLint** is configured via flat config (`eslint.config.mjs`) and runs in CI/pre-commit.
- **Prettier** (with the Tailwind CSS plugin) ensures consistent formatting and class ordering.
- **Husky + lint-staged** run before every commit to auto-format staged files and fix lint issues.
- Tailwind theme tokens live in `src/app/globals.css` alongside responsive typography rules.

## Environment variables

Copy `.env.example` and provide values for the following keys based on your infrastructure:

- `DATABASE_URL`, `DIRECT_URL` – primary and direct connections for your database layer.
- `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` – Stripe billing + webhooks.
- `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`, `S3_REGION`, `S3_BUCKET` – object storage for uploads and assets.
- `AI_API_KEY`, `AI_API_BASE_URL` – optional API credentials for AI-powered features.
- `NEXT_PUBLIC_APP_URL`, `NEXTAUTH_SECRET` – application URLs and session/secrets for auth tooling.

## Deployment

Deploy to your preferred platform (Vercel, AWS, etc.). Ensure all required environment variables are configured and run `npm run build` before hosting the production server.
