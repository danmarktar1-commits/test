const path = require("path");
const CreditLedger = require("./CreditLedger");

const storageFilePath = path.resolve(__dirname, "../../data/ledger.json");

const ledger = new CreditLedger({ storageFilePath });

module.exports = {
  ledger,
  CreditLedger,
};
