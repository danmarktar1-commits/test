const test = require("node:test");
const assert = require("node:assert/strict");

const { runGenerationPipeline } = require("../src/pipeline/generationPipeline");
const { InsufficientCreditsError } = require("../src/credit/errors");
const { createTestLedger } = require("./helpers/testLedger");

const customCheckoutUrl = "https://buy.stripe.com/test_custom";

test("pipeline consumes credits per generation", async () => {
  const { ledger, cleanup } = createTestLedger();
  ledger.addCredits("pipeline-user", 5);

  const result = await runGenerationPipeline({
    userId: "pipeline-user",
    generations: [{ prompt: "one" }, { prompt: "two" }],
    costPerGeneration: 2,
    ledgerInstance: ledger,
    generator: async (payload, index) => ({ ...payload, index }),
  });

  assert.equal(result.creditsCharged, 4);
  assert.equal(result.remainingCredits, 1);
  assert.equal(result.results.length, 2);
  assert.deepEqual(
    result.results.map((item) => item.index),
    [0, 1]
  );

  cleanup();
});

test("pipeline stops when credits run out and surfaces UI messaging", async () => {
  const { ledger, cleanup } = createTestLedger();
  ledger.addCredits("low-user", 2);

  await assert.rejects(
    () =>
      runGenerationPipeline({
        userId: "low-user",
        generations: [{ id: 1 }, { id: 2 }, { id: 3 }],
        costPerGeneration: 1,
        ledgerInstance: ledger,
        checkoutUrl: customCheckoutUrl,
      }),
    (error) => {
      assert(error instanceof InsufficientCreditsError);
      assert.equal(error.required, 1);
      assert.equal(error.available, 0);
      assert.equal(error.missing, 1);
      assert(error.data.ui);
      assert.equal(error.data.ui.cta.href, customCheckoutUrl);
      assert.equal(error.data.ui.heading, "Not enough credits");
      return true;
    }
  );

  assert.equal(ledger.getBalance("low-user"), 0);
  cleanup();
});
