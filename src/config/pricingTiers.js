export const pricingTiers = [
  {
    id: 'starter',
    name: 'Starter',
    pricing: {
      monthly: 29,
      yearly: 290,
      billingLabels: {
        monthly: 'Billed monthly',
        yearly: 'Billed annually (save 2 months)'
      }
    },
    description: 'Launch intelligent reports with automated insights for new teams.',
    idealFor: 'Seed to Series A teams shipping their first data experiences.',
    features: [
      'Up to 5,000 tracked events monthly',
      'Unlimited dashboards & share links',
      'AI narrative summaries every 24 hours',
      'Email support with a <24 hour response'
    ],
    highlight: false,
    checkoutPath: '/checkout/starter',
    stripePriceId: 'price_starter_monthly'
  },
  {
    id: 'growth',
    name: 'Growth',
    pricing: {
      monthly: 89,
      yearly: 890,
      billingLabels: {
        monthly: 'Billed monthly',
        yearly: 'Billed annually (save 2 months)'
      }
    },
    description: 'Scale experimentation with advanced automation and collaboration.',
    idealFor: 'High-velocity product teams running weekly experiments.',
    features: [
      'Up to 100,000 tracked events monthly',
      'Experiment comparison workspace',
      'Realtime anomaly detection',
      'AI coach for opportunity sizing',
      'Priority chat & video support'
    ],
    highlight: true,
    checkoutPath: '/checkout/growth',
    stripePriceId: 'price_growth_monthly'
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    pricing: {
      monthly: 189,
      yearly: 1890,
      billingLabels: {
        monthly: 'Custom billing cycles',
        yearly: 'Custom billing cycles'
      }
    },
    description: 'End-to-end insights platform with compliance, governance, and SSO.',
    idealFor: 'Global organizations with dedicated analytics teams.',
    features: [
      'Unlimited tracked events and workspaces',
      'Granular governance & audit trail',
      'Dedicated success architect',
      'Private model hosting & SOC2',
      'Guaranteed <4 hour response SLAs'
    ],
    highlight: false,
    checkoutPath: '/contact/sales',
    stripePriceId: 'price_enterprise_contract'
  }
];

export const defaultCurrency = 'USD';
