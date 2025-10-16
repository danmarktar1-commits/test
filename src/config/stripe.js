const DEFAULT_CHECKOUT_URL = "https://buy.stripe.com/test_checkout";

function getStripeCheckoutUrl() {
  return process.env.STRIPE_CHECKOUT_URL || DEFAULT_CHECKOUT_URL;
}

module.exports = {
  getStripeCheckoutUrl,
};
