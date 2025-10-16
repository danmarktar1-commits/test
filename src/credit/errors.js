class CreditLedgerError extends Error {
  constructor(message, data = {}) {
    super(message);
    this.name = this.constructor.name;
    this.data = data;
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

class InsufficientCreditsError extends CreditLedgerError {
  constructor({ userId, required, available, metadata = {} }) {
    const missing = Math.max(0, required - available);
    super(
      `User ${userId} requires ${required} credits but only has ${available}.`,
      { userId, required, available, missing, metadata }
    );
    this.userId = userId;
    this.required = required;
    this.available = available;
    this.missing = missing;
    this.metadata = metadata;
  }
}

module.exports = {
  CreditLedgerError,
  InsufficientCreditsError,
};
