# Prisma + Supabase Database Layer

This project provides a Prisma ORM setup targeting a Supabase/PostgreSQL database. It models the core entities needed for user-driven image processing workflows, including user profiles, image jobs, credit ledgers, subscription metadata, and API keys.

## Getting started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment variables**

   Copy `.env.example` to `.env` and update the `DATABASE_URL` with your Supabase (or local Postgres) connection string:

   ```bash
   cp .env.example .env
   ```

3. **Apply migrations**

   Generate the Prisma client and run the initial migration to set up your database schema:

   ```bash
   npm run prisma:generate
   npm run prisma:migrate
   ```

   Subsequent schema changes can be captured with additional `prisma migrate dev --name <change>` commands.

4. **Seed development data**

   A seed script is provided to populate the database with a demo user, ledger records, a completed image job, subscription metadata, and an API key placeholder:

   ```bash
   npm run db:seed
   ```

   Ensure that the configured database is empty or that the seed data (`demo@example.com`, etc.) does not conflict with existing records.

## Prisma schema overview

The Prisma schema (`prisma/schema.prisma`) models the following entities:

- **UserProfile** – Core user information, display preferences, and relationships to ledger, subscriptions, jobs, and API keys.
- **ImageJob** – Tracks uploaded assets, processed outputs, status transitions, and any associated credit transactions.
- **CreditLedger** & **CreditLedgerTransaction** – Maintain running credit balances and detailed transaction history per user.
- **SubscriptionMetadata** – Stores the latest subscription state for each user, including provider-specific metadata.
- **ApiKey** – Represents hashed API keys with optional labels, scopes, and revocation timestamps.

Enums are provided for image job statuses, supported subscription providers, and subscription status fields.

## Server-only data access helpers

Type-safe data access helpers live under `src/db`. Each module:

- Validates inputs with Zod before interacting with the database.
- Parses Prisma results through shared Zod schemas (`src/db/schema.ts`) for strong runtime guarantees.
- Throws when imported in non-server contexts via the `assertServerOnly` guard.

These helpers cover common workflows such as creating user profiles, recording credit ledger activity, creating and completing image jobs, managing API keys, and synchronising subscription metadata.

## Additional commands

- **Generate Prisma Client**: `npm run prisma:generate`
- **Create a new migration**: `npm run prisma:migrate -- --name <migration-name>`
- **Deploy migrations in CI/production**: `npm run prisma:deploy`

Consult the [Prisma documentation](https://www.prisma.io/docs) for advanced usage, and Supabase's docs for managing database instances and connection credentials.
