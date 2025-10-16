import Link from "next/link";

import { Container } from "@/components/layout/container";

const checkoutSteps = ["Review plan", "Billing details", "Confirm payment"];

export default function CheckoutPage() {
  return (
    <div className="pb-20">
      <Container className="grid gap-10 py-16 lg:grid-cols-[2fr_1fr]">
        <div className="border-border/60 bg-surface rounded-3xl border p-6 shadow-sm sm:p-8">
          <div className="text-muted-foreground flex items-center gap-3 text-xs font-semibold tracking-[0.2em] uppercase">
            {checkoutSteps.map((step, index) => (
              <div key={step} className="flex items-center gap-3">
                <span className="border-border/60 text-foreground flex h-8 w-8 items-center justify-center rounded-full border text-sm">
                  {index + 1}
                </span>
                <span className="text-muted-foreground/80 hidden sm:inline">{step}</span>
                {index !== checkoutSteps.length - 1 ? (
                  <span aria-hidden className="hidden sm:inline">
                    →
                  </span>
                ) : null}
              </div>
            ))}
          </div>

          <h1 className="mt-8 text-3xl font-semibold text-balance sm:text-4xl">
            Final step: confirm your upgrade.
          </h1>
          <p className="text-muted-foreground mt-3 text-sm sm:text-base">
            Complete billing information for the Growth plan. You can cancel anytime, and unused
            time is automatically credited.
          </p>

          <form className="mt-8 grid gap-5">
            <div className="grid gap-2">
              <label className="text-foreground text-sm font-medium" htmlFor="company">
                Company name
              </label>
              <input
                id="company"
                name="company"
                placeholder="Acme Inc."
                className="border-border/60 text-foreground focus-visible:outline-brand/60 h-11 rounded-2xl border bg-transparent px-4 text-sm shadow-inner focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-2">
                <label className="text-foreground text-sm font-medium" htmlFor="cardNumber">
                  Card number
                </label>
                <input
                  id="cardNumber"
                  name="cardNumber"
                  placeholder="4242 4242 4242 4242"
                  className="border-border/60 text-foreground focus-visible:outline-brand/60 h-11 rounded-2xl border bg-transparent px-4 text-sm shadow-inner focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                />
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                <div className="grid gap-2">
                  <label className="text-foreground text-sm font-medium" htmlFor="exp">
                    Exp. date
                  </label>
                  <input
                    id="exp"
                    name="exp"
                    placeholder="08 / 27"
                    className="border-border/60 text-foreground focus-visible:outline-brand/60 h-11 rounded-2xl border bg-transparent px-4 text-sm shadow-inner focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                  />
                </div>
                <div className="grid gap-2">
                  <label className="text-foreground text-sm font-medium" htmlFor="cvc">
                    CVC
                  </label>
                  <input
                    id="cvc"
                    name="cvc"
                    placeholder="123"
                    className="border-border/60 text-foreground focus-visible:outline-brand/60 h-11 rounded-2xl border bg-transparent px-4 text-sm shadow-inner focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                  />
                </div>
              </div>
            </div>
            <div className="grid gap-2">
              <label className="text-foreground text-sm font-medium" htmlFor="coupon">
                Promo code
              </label>
              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  id="coupon"
                  name="coupon"
                  placeholder="LAUNCH2025"
                  className="border-border/60 text-foreground focus-visible:outline-brand/60 h-11 flex-1 rounded-2xl border bg-transparent px-4 text-sm shadow-inner focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                />
                <button
                  type="button"
                  className="border-border/60 text-foreground hover:border-brand hover:text-brand inline-flex items-center justify-center rounded-full border px-4 py-2 text-sm font-semibold transition"
                >
                  Apply
                </button>
              </div>
            </div>
            <button
              type="submit"
              className="bg-brand hover:bg-brand-600 focus-visible:outline-brand-600 inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-white shadow-lg transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              Confirm upgrade
            </button>
          </form>

          <p className="text-muted-foreground mt-6 text-xs">
            Secure payments powered by Stripe. You will receive an invoice and onboarding resources
            instantly after confirming your upgrade.
          </p>
        </div>

        <aside className="border-border/60 bg-surface flex h-max flex-col gap-5 rounded-3xl border p-6 shadow-sm sm:p-8">
          <div>
            <p className="text-muted-foreground text-sm font-semibold tracking-[0.18em] uppercase">
              Plan summary
            </p>
            <p className="text-foreground mt-4 text-2xl font-semibold">Growth</p>
            <p className="text-muted-foreground text-sm">$79 / month · billed monthly</p>
          </div>
          <div className="text-muted-foreground grid gap-3 text-sm">
            <p>Includes unlimited projects and priority support.</p>
            <p>
              Usage in excess of plan limits is billed automatically at the end of each billing
              cycle.
            </p>
          </div>
          <div className="border-border/60 bg-muted/60 text-muted-foreground rounded-2xl border border-dashed p-4 text-xs">
            Need a custom procurement workflow?
            <Link
              href="mailto:billing@nextwave.dev"
              className="text-brand hover:text-brand-600 ml-1 font-medium"
            >
              Contact sales
            </Link>
            .
          </div>
        </aside>
      </Container>
    </div>
  );
}
