import { formatCurrency } from '../utils/currency.js';

export function PricingSection(tiers, currency = 'USD') {
  const cards = tiers
    .map((tier) => {
      const badge = tier.highlight
        ? '<span class="inline-flex items-center rounded-full bg-primary-500/20 px-3 py-1 text-xs font-semibold text-primary-200">Most popular</span>'
        : '';

      const cardClasses = tier.highlight
        ? 'border-primary-500/60 bg-white/[0.04] shadow-xl shadow-primary-500/20'
        : 'border-white/10 bg-white/[0.02]';

      return `
        <article
          class="flex flex-col gap-6 rounded-3xl border ${cardClasses} p-8"
          data-tier
          data-tier-id="${tier.id}"
          data-monthly="${tier.pricing.monthly}"
          data-yearly="${tier.pricing.yearly}"
          data-billing-monthly="${tier.pricing.billingLabels.monthly}"
          data-billing-yearly="${tier.pricing.billingLabels.yearly}"
        >
          <header class="space-y-3">
            <div class="flex items-center justify-between gap-3">
              <h3 class="text-2xl font-semibold text-white">${tier.name}</h3>
              ${badge}
            </div>
            <p class="text-sm text-white/70">${tier.description}</p>
            <p class="text-xs uppercase tracking-wide text-white/40">${tier.idealFor}</p>
          </header>
          <div>
            <div class="flex items-baseline gap-2">
              <span class="text-4xl font-semibold text-white" data-price>${formatCurrency(
                tier.pricing.monthly,
                currency
              )}</span>
              <span class="text-sm text-white/50" data-billing>${tier.pricing.billingLabels.monthly}</span>
            </div>
          </div>
          <ul class="flex-1 space-y-3 text-sm text-white/70">
            ${tier.features
              .map(
                (feature) => `
                <li class="flex items-start gap-3">
                  <svg class="mt-1 h-4 w-4 flex-none text-primary-300" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  <span>${feature}</span>
                </li>
              `)
              .join('')}
          </ul>
          <a
            href="${tier.checkoutPath}"
            class="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-500/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-200"
            aria-label="Select ${tier.name} plan"
          >
            Choose ${tier.name}
          </a>
          <p class="text-xs text-white/40">Stripe price: ${tier.stripePriceId}</p>
        </article>
      `;
    })
    .join('');

  return `
    <section id="pricing" class="relative border-t border-white/5 bg-gradient-to-b from-slate-950 to-slate-950/80 py-24">
      <div class="mx-auto flex max-w-6xl flex-col gap-12 px-6 sm:px-8">
        <header class="space-y-4 text-center">
          <div class="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white/60">
            Pricing
          </div>
          <h2 class="text-3xl font-semibold text-white sm:text-4xl">
            Pricing designed to scale with you
          </h2>
          <p class="mx-auto max-w-2xl text-sm text-white/70 sm:text-base">
            Flexible plans with the same PulseLabs intelligence. Switch between monthly and annual at any time.
          </p>
        </header>
        <div class="flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            class="pricing-toggle inline-flex items-center gap-2 rounded-full border border-primary-500/60 bg-primary-500 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-primary-500/30 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-200"
            data-mode="monthly"
            aria-pressed="true"
          >
            Monthly
          </button>
          <button
            type="button"
            class="pricing-toggle inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-semibold text-white/70 transition hover:border-primary-500/50 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-200"
            data-mode="yearly"
            aria-pressed="false"
          >
            Annual <span class="ml-2 inline-flex items-center rounded-full bg-primary-500/20 px-2 py-0.5 text-[10px] font-semibold text-primary-200">Save 2 months</span>
          </button>
        </div>
        <div class="grid gap-6 md:grid-cols-3">
          ${cards}
        </div>
      </div>
    </section>
  `;
}
