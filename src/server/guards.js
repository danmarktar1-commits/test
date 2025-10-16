const { ledger: defaultLedger } = require("../credit");
const { InsufficientCreditsError } = require("../credit/errors");
const { getStripeCheckoutUrl } = require("../config/stripe");
const { decorateInsufficientCreditsError } = require("../ui/messages");

function normalizeGenerationCount(generations) {
  if (Array.isArray(generations)) {
    return generations.length;
  }
  if (typeof generations === "number") {
    return generations;
  }
  return 0;
}

function ensureCreditsForGenerations({
  userId,
  generations,
  costPerGeneration = 1,
  checkoutUrl = getStripeCheckoutUrl(),
  ledgerInstance = defaultLedger,
}) {
  const generationCount = normalizeGenerationCount(generations);
  const required = generationCount * costPerGeneration;
  try {
    ledgerInstance.requireBalance(userId, required, {
      reason: "preflight",
      generations: generationCount,
      costPerGeneration,
    });
  } catch (error) {
    if (error instanceof InsufficientCreditsError) {
      throw decorateInsufficientCreditsError(error, { checkoutUrl });
    }
    throw error;
  }

  return {
    required,
    available: ledgerInstance.getBalance(userId),
  };
}

module.exports = {
  ensureCreditsForGenerations,
};
