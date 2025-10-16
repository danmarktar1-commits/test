import Link from "next/link";

import { Container } from "@/components/layout/container";

const stats = [
  { label: "Teams launched", value: "2.5k+" },
  { label: "Avg. ROI", value: "312%" },
  { label: "Automation savings", value: "18hrs" },
  { label: "Global regions", value: "36" },
];

const features = [
  {
    title: "Composable infrastructure",
    description:
      "Starter templates, analytics dashboards, and billing workflows stitched together so you can focus on your product, not your plumbing.",
  },
  {
    title: "Opinionated defaults",
    description:
      "Beautiful typography, accessible components, and production ready tooling configured out of the box for your team.",
  },
  {
    title: "Enterprise integration",
    description:
      "Stripe, Postgres, S3, and AI providers are first-class citizens. Toggle features as your business scales without painful rewrites.",
  },
];

export default function LandingPage() {
  return (
    <div className="flex flex-col">
      <section className="border-border/60 from-brand-50 via-surface relative overflow-hidden border-b bg-gradient-to-br to-white dark:from-[#120b24] dark:via-[#0b0616] dark:to-[#05030d]">
        <div className="bg-brand/20 pointer-events-none absolute -top-32 left-1/2 h-72 w-[720px] -translate-x-1/2 rounded-full blur-3xl" />
        <Container className="relative flex flex-col gap-12 py-20 sm:py-24">
          <div className="mx-auto max-w-3xl text-center sm:mx-0 sm:text-left">
            <span className="border-brand/40 bg-brand/10 text-brand-700 dark:text-brand-200 inline-flex items-center gap-2 rounded-full border px-4 py-1 text-xs font-semibold tracking-[0.18em] uppercase">
              Launch faster
            </span>
            <h1 className="mt-6 text-4xl font-semibold text-balance sm:text-5xl lg:text-6xl">
              Ship a polished SaaS experience in record time.
            </h1>
            <p className="text-muted-foreground mt-4 text-lg sm:text-xl">
              NextWave is a modern starter kit for high-velocity SaaS teams. Opinionated layouts,
              dependable tooling, and integration-ready architecture let you move from idea to
              revenue without the busywork.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/checkout"
                className="bg-brand hover:bg-brand-600 focus-visible:outline-brand-600 inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-white shadow-lg transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                Start your free trial
              </Link>
              <Link
                href="/pricing"
                className="border-border/60 text-foreground hover:border-brand hover:text-brand inline-flex items-center justify-center rounded-full border px-6 py-3 text-sm font-semibold transition"
              >
                Explore pricing
              </Link>
            </div>
          </div>
          <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="border-border/60 bg-surface/80 rounded-3xl border px-6 py-5 text-center shadow-sm backdrop-blur sm:text-left"
              >
                <dt className="text-muted-foreground text-xs font-semibold tracking-[0.2em] uppercase">
                  {stat.label}
                </dt>
                <dd className="text-foreground mt-2 text-2xl font-semibold">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section>
        <Container className="py-16 sm:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-semibold text-balance sm:text-4xl">
              Everything you need to ship, scale, and stand out.
            </h2>
            <p className="text-muted-foreground mt-4 text-base sm:text-lg">
              Pre-built layouts, theming primitives, and resilient integrations mean your team can
              pick up this toolkit and produce production-ready SaaS experiences within hours.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="border-border/60 bg-surface hover:border-brand/50 flex flex-col gap-3 rounded-3xl border p-6 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="bg-brand/10 text-brand h-10 w-10 rounded-2xl">★</span>
                <h3 className="text-foreground text-lg font-semibold">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-20">
        <Container>
          <div className="border-border/60 bg-brand overflow-hidden rounded-3xl border text-white shadow-lg">
            <div className="grid gap-8 p-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
              <div>
                <h3 className="text-3xl font-semibold text-balance sm:text-4xl">
                  Designed for founders. Trusted by teams.
                </h3>
                <p className="mt-4 text-base text-white/80">
                  Bring your product vision to life with curated patterns, validated flows, and
                  sensible defaults. Deploy to production on day one with confidence.
                </p>
              </div>
              <div className="flex flex-col gap-3 rounded-3xl bg-white/10 p-6 text-sm text-white/90 backdrop-blur">
                <p className="font-semibold tracking-[0.2em] uppercase">What&apos;s included</p>
                <ul className="grid gap-2">
                  <li>✓ Next.js App Router &amp; TypeScript setup</li>
                  <li>✓ Tailwind theme tokens &amp; responsive typography</li>
                  <li>✓ Dashboard shell, pricing, and checkout templates</li>
                  <li>✓ CI-ready linting, formatting, and pre-commit hooks</li>
                </ul>
                <Link
                  href="/dashboard"
                  className="text-brand mt-4 inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold shadow-sm transition hover:bg-white/90"
                >
                  Preview the dashboard
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
