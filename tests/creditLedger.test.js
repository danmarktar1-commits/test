const test = require("node:test");
const assert = require("node:assert/strict");

const { InsufficientCreditsError } = require("../src/credit/errors");
const { createTestLedger } = require("./helpers/testLedger");

test("adds and consumes credits while tracking transactions", (t) => {
  const { ledger, cleanup } = createTestLedger();
  ledger.addCredits("user-123", 10, { reason: "purchase" });
  assert.equal(ledger.getBalance("user-123"), 10);

  ledger.consumeCredits("user-123", 4, { reason: "generation" });
  assert.equal(ledger.getBalance("user-123"), 6);

  const transactions = ledger.getTransactions("user-123");
  assert.equal(transactions.length, 2);
  assert.deepEqual(
    transactions.map((tx) => tx.type),
    ["credit", "debit"]
  );
  assert.equal(transactions[1].balance, 6);

  cleanup();
});

test("throws InsufficientCreditsError with metadata", (t) => {
  const { ledger, cleanup } = createTestLedger();

  ledger.addCredits("user-999", 1, { reason: "promo" });
  assert.throws(
    () => ledger.consumeCredits("user-999", 3, { reason: "generation" }),
    (error) => {
      assert(error instanceof InsufficientCreditsError);
      assert.equal(error.required, 3);
      assert.equal(error.available, 1);
      assert.equal(error.missing, 2);
      assert.equal(error.metadata.reason, "generation");
      return true;
    }
  );

  cleanup();
});

test("requireBalance supports preflight checks", (t) => {
  const { ledger, cleanup } = createTestLedger();

  ledger.addCredits("preflight-user", 5);
  assert.doesNotThrow(() =>
    ledger.requireBalance("preflight-user", 5, { reason: "preflight" })
  );
  assert.equal(ledger.getBalance("preflight-user"), 5);

  assert.throws(
    () => ledger.requireBalance("preflight-user", 6, { reason: "preflight" }),
    InsufficientCreditsError
  );

  cleanup();
});
