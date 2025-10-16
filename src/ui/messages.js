const { getStripeCheckoutUrl } = require("../config/stripe");

function buildInsufficientCreditsMessage({ error, checkoutUrl = getStripeCheckoutUrl() }) {
  const { missing, required, available } = error;
  return {
    type: "error",
    heading: "Not enough credits",
    body: `You need ${missing} more credits to complete this request. (${available} available of ${required} required).`,
    cta: {
      label: "Purchase credits",
      href: checkoutUrl,
    },
  };
}

function decorateInsufficientCreditsError(error, { checkoutUrl } = {}) {
  if (!error || typeof error !== "object") {
    return error;
  }
  const message = buildInsufficientCreditsMessage({
    error,
    checkoutUrl,
  });
  error.data = {
    ...error.data,
    ui: message,
  };
  return error;
}

module.exports = {
  buildInsufficientCreditsMessage,
  decorateInsufficientCreditsError,
};
