const fs = require("fs");
const path = require("path");
const { InsufficientCreditsError } = require("./errors");

function nowIso() {
  return new Date().toISOString();
}

function toPositiveNumber(amount, message) {
  const value = Number(amount);
  if (!Number.isFinite(value) || value <= 0) {
    throw new Error(message);
  }
  return value;
}

class CreditLedger {
  constructor({ storageFilePath }) {
    if (!storageFilePath) {
      throw new Error("storageFilePath is required");
    }
    this.storageFilePath = storageFilePath;
    this._state = { users: {} };
    this._load();
  }

  _load() {
    try {
      const raw = fs.readFileSync(this.storageFilePath, "utf8");
      this._state = JSON.parse(raw);
    } catch (error) {
      if (error.code === "ENOENT") {
        this._persist();
      } else {
        throw error;
      }
    }
  }

  _persist() {
    const dir = path.dirname(this.storageFilePath);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(
      this.storageFilePath,
      JSON.stringify(this._state, null, 2),
      "utf8"
    );
  }

  _ensureUser(userId) {
    if (!userId) {
      throw new Error("userId is required");
    }
    if (!this._state.users[userId]) {
      this._state.users[userId] = {
        balance: 0,
        transactions: [],
      };
    }
    return this._state.users[userId];
  }

  resetAll() {
    this._state = { users: {} };
    this._persist();
  }

  resetUser(userId) {
    if (this._state.users[userId]) {
      delete this._state.users[userId];
      this._persist();
    }
  }

  getBalance(userId) {
    const user = this._ensureUser(userId);
    return user.balance;
  }

  getTransactions(userId) {
    const user = this._ensureUser(userId);
    return [...user.transactions];
  }

  requireBalance(userId, amount, metadata = {}) {
    const normalizedAmount = Number(amount);
    if (!Number.isFinite(normalizedAmount)) {
      throw new Error("amount must be a finite number");
    }
    if (normalizedAmount <= 0) {
      return true;
    }
    const user = this._ensureUser(userId);
    if (user.balance < normalizedAmount) {
      throw new InsufficientCreditsError({
        userId,
        required: normalizedAmount,
        available: user.balance,
        metadata,
      });
    }
    return true;
  }

  addCredits(userId, amount, metadata = {}) {
    const normalizedAmount = toPositiveNumber(
      amount,
      "amount must be greater than zero to add credits"
    );
    const user = this._ensureUser(userId);
    user.balance += normalizedAmount;
    user.transactions.push({
      id: `${user.transactions.length + 1}:credit`,
      type: "credit",
      amount: normalizedAmount,
      balance: user.balance,
      metadata,
      timestamp: nowIso(),
    });
    this._persist();
    return user.balance;
  }

  consumeCredits(userId, amount, metadata = {}) {
    const normalizedAmount = toPositiveNumber(
      amount,
      "amount must be greater than zero to consume credits"
    );
    this.requireBalance(userId, normalizedAmount, metadata);
    const user = this._ensureUser(userId);
    user.balance -= normalizedAmount;
    user.transactions.push({
      id: `${user.transactions.length + 1}:debit`,
      type: "debit",
      amount: normalizedAmount,
      balance: user.balance,
      metadata,
      timestamp: nowIso(),
    });
    this._persist();
    return user.balance;
  }
}

module.exports = CreditLedger;
