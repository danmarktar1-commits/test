import Link from "next/link";

import { Container } from "@/components/layout/container";

const footerLinks = [
  {
    label: "Changelog",
    href: "/dashboard",
  },
  {
    label: "Documentation",
    href: "/pricing",
  },
  {
    label: "Support",
    href: "/checkout",
  },
];

export function SiteFooter() {
  return (
    <footer className="border-border/60 bg-surface border-t">
      <Container className="flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <p className="text-foreground text-sm font-semibold">NextWave</p>
          <p className="text-muted-foreground max-w-xl text-sm">
            Building the future of SaaS experiences with opinionated tooling, collaborative
            dashboards, and enterprise-ready integrations.
          </p>
        </div>
        <nav className="text-muted-foreground flex flex-wrap items-center gap-4 text-sm">
          {footerLinks.map((link) => (
            <Link key={link.label} href={link.href} className="hover:text-foreground transition">
              {link.label}
            </Link>
          ))}
        </nav>
      </Container>
    </footer>
  );
}
