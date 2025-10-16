const fs = require("fs");
const os = require("os");
const path = require("path");

const CreditLedger = require("../../src/credit/CreditLedger");

function createTestLedger() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "ledger-test-"));
  const storageFilePath = path.join(dir, "ledger.json");
  const ledger = new CreditLedger({ storageFilePath });
  const cleanup = () => fs.rmSync(dir, { recursive: true, force: true });
  return { ledger, cleanup };
}

module.exports = {
  createTestLedger,
};
