import Link from "next/link";

import { Container } from "@/components/layout/container";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Starter",
    price: "$29",
    cadence: "per month",
    description: "Perfect for early-stage products validating their next big idea.",
    features: ["Up to 5 team members", "Email analytics", "Shared dashboard library"],
    cta: "Choose Starter",
  },
  {
    name: "Growth",
    price: "$79",
    cadence: "per month",
    description: "Unlock automation, advanced metrics, and priority support as you scale.",
    features: [
      "Unlimited team seats",
      "Automated usage billing",
      "Audit-ready activity history",
      "Priority support",
    ],
    highlighted: true,
    cta: "Start Growth trial",
  },
  {
    name: "Enterprise",
    price: "Custom",
    cadence: "",
    description: "Purpose-built programs for security-conscious, global organizations.",
    features: [
      "Custom SLAs & onboarding",
      "SOC 2 Type II documentation",
      "Dedicated solutions engineer",
      "Private beta features",
    ],
    cta: "Book a call",
  },
];

export default function PricingPage() {
  return (
    <div className="pb-20">
      <Container className="py-16 sm:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-semibold text-balance sm:text-5xl">
            Flexible pricing for growing teams.
          </h1>
          <p className="text-muted-foreground mt-4 text-base sm:text-lg">
            Scale with usage-based billing, transparent limits, and enterprise-ready guardrails.
            Upgrade or downgrade in seconds.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={cn(
                "border-border/60 bg-surface hover:border-brand/60 flex h-full flex-col gap-6 rounded-3xl border p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg",
                plan.highlighted && "ring-brand ring-2",
              )}
            >
              <div>
                <p className="text-muted-foreground text-sm font-semibold tracking-[0.18em] uppercase">
                  {plan.name}
                </p>
                <p className="text-foreground mt-4 flex items-baseline gap-1 text-4xl font-semibold">
                  {plan.price}
                  <span className="text-muted-foreground text-sm font-medium">{plan.cadence}</span>
                </p>
                <p className="text-muted-foreground mt-3 text-sm">{plan.description}</p>
              </div>
              <ul className="text-foreground/90 grid gap-2 text-sm">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <span aria-hidden className="text-brand">
                      ●
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/checkout"
                className={cn(
                  "mt-auto inline-flex items-center justify-center rounded-full px-5 py-2 text-sm font-semibold transition",
                  plan.highlighted
                    ? "bg-brand hover:bg-brand-600 text-white shadow-lg"
                    : "border-border/60 text-foreground hover:border-brand hover:text-brand border",
                )}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
        <div className="border-border/60 bg-muted/60 text-muted-foreground mt-16 rounded-3xl border p-8 text-center text-sm">
          Looking for annual pricing or custom procurement? Email us at
          <a
            className="text-brand hover:text-brand-600 ml-2 font-medium"
            href="mailto:sales@nextwave.dev"
          >
            sales@nextwave.dev
          </a>
          .
        </div>
      </Container>
    </div>
  );
}
