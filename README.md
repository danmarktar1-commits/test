# Project QA Hardening Starter

This repository provides a hardened foundation for teams preparing to ship a production SaaS product with confidence. It bundles:

- A minimal Express-based backend with opinionated service layers for authentication, uploads, and billing checkout stubs.
- End-to-end coverage powered by Playwright that walks through the same operator journeys founders rely on.
- Unit and integration tests validating the critical service logic that supports those flows.
- CI/CD wiring for linting, type-checking, testing, and browser automation so every pull request is vetted automatically.
- Deployment documentation for Vercel (frontend), Supabase (database & auth), Stripe (billing), and Amazon S3 (asset storage).

> **Goal:** Give founding teams a turnkey blueprint that satisfies a typical "ready for $10k MRR" diligence checklist before launch day.

---

## Architecture Overview

```text
┌─────────────────────────────────────────────┐
│ Express Application                         │
│ ├─ Routes (auth, upload, checkout)          │
│ └─ Static front-end sandbox (public/)        │
├─────────────────────────────────────────────┤
│ Domain Services                             │
│ ├─ AuthService        → issues session token│
│ ├─ UploadService      → creates S3 signed URL│
│ └─ CheckoutService    → simulates Stripe flow│
├─────────────────────────────────────────────┤
│ Quality Gates                                │
│ ├─ Unit tests (Vitest)                       │
│ ├─ Integration tests (Supertest)             │
│ └─ E2E tests (Playwright)                    │
└─────────────────────────────────────────────┘
```

- **Backend** – `src/app.ts` wires the services into an Express app that exposes JSON APIs and a static UI (`public/index.html`). The UI mirrors the three golden customer flows: signing in, preparing an upload, and launching a checkout session.
- **Domain services** – `src/services` contains deterministic business logic kept free of transport concerns, enabling direct unit testing in isolation.
- **Testing** – `tests/` hosts unit/integration suites. Playwright specs live in `e2e/` and exercise the sandbox exactly how customers will.

---

## Local Development

### Prerequisites

- Node.js 18+
- npm 9+

### Install dependencies

```bash
npm install
```

### Start the sandbox server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to interact with the auth, upload, and checkout forms.

### Quality commands

| Command               | Description                                |
| --------------------- | ------------------------------------------ |
| `npm run lint`        | Lints TypeScript files with ESLint          |
| `npm run typecheck`   | Runs the TypeScript compiler in no-emit mode|
| `npm run test`        | Executes unit & integration tests via Vitest|
| `npm run test:e2e`    | Launches Playwright end-to-end tests        |

> **Playwright browsers:** Run `npx playwright install --with-deps` once locally (and in CI) to provision the required browser binaries.

---

## Environment Configuration

All configuration values resolve from environment variables with sensible defaults for development. The following table documents the core settings used in production and staging environments.

| Variable                | Purpose                                           | Example                         |
| ----------------------- | ------------------------------------------------- | ------------------------------- |
| `PORT`                  | HTTP port for the Express server                  | `3000`                          |
| `VERCEL_PROJECT_ID`     | Target Vercel project identifier (deploys)        | `prj_abc123`                    |
| `SUPABASE_URL`          | Supabase project REST URL                         | `https://xyzcompany.supabase.co`|
| `SUPABASE_ANON_KEY`     | Public anon key for Supabase client usage        | `eyJhbGciOiJIUzI1NiIsInR5cCI...`|
| `STRIPE_SECRET_KEY`     | Stripe secret API key for server-side calls       | `sk_live_...`                   |
| `STRIPE_WEBHOOK_SECRET` | Validates webhook signatures                      | `whsec_...`                     |
| `S3_BUCKET`             | Name of the asset bucket                          | `prod-app-uploads`              |
| `S3_REGION`             | AWS region hosting the bucket                     | `us-east-1`                     |
| `S3_ACCESS_KEY_ID`      | IAM access key for upload/signing operations      | `AKIA...`                       |
| `S3_SECRET_ACCESS_KEY`  | Matching secret key                               | `abcd1234...`                   |

Use a `.env` file locally (auto-ignored) and configure matching secrets in Vercel (frontend), Supabase (database), and your deployment platform of choice for the backend.

---

## Launch Checklist (\~$10k MRR Readiness)

1. **Authentication**
   - [ ] Supabase auth configured with required providers (email, OAuth)
   - [ ] Session storage hardened (HTTP-only cookies, secure tokens)
   - [ ] Password policy + MFA toggles documented
2. **Data & Files**
   - [ ] Amazon S3 bucket with lifecycle policies & object encryption
   - [ ] Upload Service configured to sign requests with IAM user restricted to bucket
   - [ ] Daily database backups scheduled via Supabase
3. **Billing**
   - [ ] Stripe products & prices provisioned for Starter, Growth, Scale tiers
   - [ ] Webhooks routed through secure endpoint with signature verification
   - [ ] Revenue recognition + refund procedures documented
4. **Operational Excellence**
   - [ ] GitHub Actions CI green (lint, typecheck, unit, integration, E2E)
   - [ ] Observability stack (error tracking, metrics, logging) configured
   - [ ] Runbook for on-call & customer support escalations
5. **Security & Compliance**
   - [ ] Secrets managed via Vercel/Stripe/Supabase & AWS secret stores
   - [ ] Dependency vulnerability scans incorporated (e.g. Dependabot)
   - [ ] Privacy policy & ToS reviewed with counsel

Mark off each line item before moving new features to production.

---

## Continuous Integration

GitHub Actions runs `lint`, `typecheck`, `test`, and `test:e2e` on every push and pull request. See [`./.github/workflows/ci.yml`](./.github/workflows/ci.yml) for the full pipeline definition. The workflow installs Playwright dependencies automatically so deterministic browser runs work in CI.

---

## Deployment Guide

Detailed setup instructions for Vercel, Supabase, Stripe, and Amazon S3 live in [`docs/deployment.md`](./docs/deployment.md).

---

## Contributing

1. Fork the repository and create a feature branch.
2. Make your changes and add tests where appropriate.
3. Run all quality gates locally.
4. Open a pull request. The CI workflow must pass before merging.

---

## License

MIT © Project QA Hardening Team
