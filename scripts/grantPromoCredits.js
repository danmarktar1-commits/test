#!/usr/bin/env node

const processArgs = process.argv.slice(2);

function printUsage() {
  console.log(
    "Usage: node scripts/grantPromoCredits.js <userId> <amount> [--note \"promo reason\"]"
  );
}

if (processArgs.length < 2) {
  printUsage();
  process.exit(1);
}

const [userId, amountRaw, ...rest] = processArgs;
const amount = Number.parseInt(amountRaw, 10);

if (Number.isNaN(amount) || amount <= 0) {
  console.error("Amount must be a positive integer.\n");
  printUsage();
  process.exit(1);
}

let note = "Promo credit";
for (let i = 0; i < rest.length; i += 1) {
  if (rest[i] === "--note" && typeof rest[i + 1] === "string") {
    note = rest[i + 1];
  }
}

const { ledger } = require("../src/credit");

const balance = ledger.addCredits(userId, amount, {
  reason: "promo",
  note,
});

console.log(
  `Granted ${amount} credits to ${userId}. New balance: ${balance} credits.`
);
