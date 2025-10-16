const test = require("node:test");
const assert = require("node:assert/strict");

const { ensureCreditsForGenerations } = require("../src/server/guards");
const { InsufficientCreditsError } = require("../src/credit/errors");
const { createTestLedger } = require("./helpers/testLedger");

const checkoutUrl = "https://buy.stripe.com/test_checkout_guard";

test("ensureCreditsForGenerations returns usage summary when sufficient", () => {
  const { ledger, cleanup } = createTestLedger();
  ledger.addCredits("guard-user", 6);

  const summary = ensureCreditsForGenerations({
    userId: "guard-user",
    generations: 3,
    costPerGeneration: 2,
    ledgerInstance: ledger,
    checkoutUrl,
  });

  assert.equal(summary.required, 6);
  assert.equal(summary.available, 6);

  cleanup();
});

test("ensureCreditsForGenerations decorates insufficient errors", () => {
  const { ledger, cleanup } = createTestLedger();
  ledger.addCredits("guard-low", 1);

  assert.throws(
    () =>
      ensureCreditsForGenerations({
        userId: "guard-low",
        generations: [1, 2, 3],
        costPerGeneration: 1,
        ledgerInstance: ledger,
        checkoutUrl,
      }),
    (error) => {
      assert(error instanceof InsufficientCreditsError);
      assert.equal(error.available, 1);
      assert.equal(error.required, 3);
      assert.equal(error.missing, 2);
      assert.equal(error.data.ui.cta.href, checkoutUrl);
      return true;
    }
  );

  cleanup();
});
