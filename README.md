# Credit Accounting Service

This repository contains a lightweight credit ledger and enforcement utilities used to manage generation pipelines.

## Getting Started

- Install dependencies (none required beyond Node.js 18+).
- Run tests with `npm test` or `node --test`.

## Usage

```js
const { credit, pipeline, server, ui } = require("./src");

// Pre-flight guard example
server.guards.ensureCreditsForGenerations({
  userId: "user-123",
  generations: 2,
  costPerGeneration: 1,
});

// Run the generation pipeline and automatically decrement credits
await pipeline.runGenerationPipeline({
  userId: "user-123",
  generations: [{ prompt: "Generate" }],
});

// Build UI messaging for insufficient credit errors
// (errors thrown by the guard and pipeline are already decorated)
```

## Scripts

- `node scripts/grantPromoCredits.js <userId> <amount> [--note "promo reason"]`

Data is persisted to `data/ledger.json` which is ignored by git to avoid committing user balances.
