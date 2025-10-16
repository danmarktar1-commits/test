import Link from "next/link";

const highlights = [
  {
    label: "Monthly recurring revenue",
    value: "$18,240",
    change: "+12.4%",
  },
  {
    label: "Active workspaces",
    value: "146",
    change: "+18",
  },
  {
    label: "Churn rate",
    value: "1.1%",
    change: "-0.3%",
  },
];

const timeline = [
  {
    title: "Checkout conversion experiment",
    timestamp: "2 hours ago",
    status: "Improved by 6.2%",
  },
  {
    title: "Workspace invitations",
    timestamp: "Yesterday",
    status: "52 pending approvals",
  },
  {
    title: "Usage insights export",
    timestamp: "Monday",
    status: "Shared with finance",
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-balance sm:text-3xl">Welcome back, team.</h1>
          <p className="text-muted-foreground mt-2 text-sm sm:text-base">
            Monitor revenue, understand workspace health, and keep billing in sync with your product
            usage.
          </p>
        </div>
        <Link
          href="/checkout"
          className="bg-brand hover:bg-brand-600 focus-visible:outline-brand-600 inline-flex items-center justify-center rounded-full px-5 py-2 text-sm font-semibold text-white shadow-sm transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          Invite teammates
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {highlights.map((highlight) => (
          <div
            key={highlight.label}
            className="border-border/60 bg-surface/70 rounded-2xl border p-5 shadow-sm"
          >
            <p className="text-muted-foreground text-xs font-semibold tracking-[0.18em] uppercase">
              {highlight.label}
            </p>
            <p className="text-foreground mt-3 text-2xl font-semibold">{highlight.value}</p>
            <p className="text-brand text-xs font-medium">{highlight.change} this month</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="border-border/60 bg-surface rounded-3xl border p-6 shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-foreground text-lg font-semibold">Activity feed</h2>
              <p className="text-muted-foreground text-sm">
                Summaries for your most important billing and product events.
              </p>
            </div>
            <Link
              href="/dashboard"
              className="text-brand hover:text-brand-600 text-sm font-semibold"
            >
              View all
            </Link>
          </div>
          <ul className="mt-6 space-y-4">
            {timeline.map((item) => (
              <li key={item.title} className="border-border/60 bg-muted/40 rounded-2xl border p-4">
                <p className="text-foreground text-sm font-semibold">{item.title}</p>
                <p className="text-muted-foreground text-xs">{item.timestamp}</p>
                <p className="text-brand mt-2 text-sm">{item.status}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="border-border/60 bg-surface rounded-3xl border p-6 shadow-sm">
          <h2 className="text-foreground text-lg font-semibold">Plan usage</h2>
          <p className="text-muted-foreground mt-2 text-sm">
            Growth plan · Next invoice on{" "}
            <strong className="text-foreground font-semibold">June 1</strong>
          </p>
          <div className="mt-6 grid gap-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Workspaces</span>
              <span className="text-foreground font-medium">146 / 200</span>
            </div>
            <div className="bg-muted h-2 rounded-full">
              <span className="bg-brand block h-full w-[72%] rounded-full" />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Automation runs</span>
              <span className="text-foreground font-medium">18,520 / 25,000</span>
            </div>
            <div className="bg-muted h-2 rounded-full">
              <span className="bg-brand/80 block h-full w-[74%] rounded-full" />
            </div>
          </div>
          <Link
            href="/pricing"
            className="border-border/60 text-foreground hover:border-brand hover:text-brand mt-6 inline-flex items-center justify-center rounded-full border px-4 py-2 text-sm font-semibold transition"
          >
            Manage billing
          </Link>
        </div>
      </div>
    </div>
  );
}
