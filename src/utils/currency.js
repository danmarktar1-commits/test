const formatters = new Map();

export function formatCurrency(amount, currency = 'USD') {
  if (!formatters.has(currency)) {
    formatters.set(
      currency,
      new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency,
        maximumFractionDigits: 0
      })
    );
  }

  return formatters.get(currency).format(amount);
}
