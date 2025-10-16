const { ledger: defaultLedger } = require("../credit");
const { InsufficientCreditsError } = require("../credit/errors");
const { getStripeCheckoutUrl } = require("../config/stripe");
const { decorateInsufficientCreditsError } = require("../ui/messages");

async function defaultGenerator(payload, index) {
  return {
    index,
    payload,
    status: "processed",
    processedAt: new Date().toISOString(),
  };
}

async function runGenerationPipeline({
  userId,
  generations,
  costPerGeneration = 1,
  generator = defaultGenerator,
  checkoutUrl = getStripeCheckoutUrl(),
  ledgerInstance = defaultLedger,
}) {
  if (!userId) {
    throw new Error("userId is required");
  }
  if (!Array.isArray(generations)) {
    throw new Error("generations must be an array");
  }
  if (generations.length === 0) {
    return {
      results: [],
      creditsCharged: 0,
      remainingCredits: ledgerInstance.getBalance(userId),
    };
  }

  const results = [];
  let charged = 0;
  for (let index = 0; index < generations.length; index += 1) {
    const payload = generations[index];
    try {
      ledgerInstance.consumeCredits(userId, costPerGeneration, {
        reason: "generation",
        generationIndex: index,
        costPerGeneration,
      });
    } catch (error) {
      if (error instanceof InsufficientCreditsError) {
        throw decorateInsufficientCreditsError(error, { checkoutUrl });
      }
      throw error;
    }
    charged += costPerGeneration;
    const result = await generator(payload, index);
    results.push(result);
  }

  return {
    results,
    creditsCharged: charged,
    remainingCredits: ledgerInstance.getBalance(userId),
  };
}

module.exports = {
  runGenerationPipeline,
  defaultGenerator,
};
