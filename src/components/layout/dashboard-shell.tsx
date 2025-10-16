import type { ReactNode } from "react";

import { Container } from "@/components/layout/container";
import { SiteHeader } from "@/components/layout/site-header";
import { DashboardNav } from "@/components/navigation/dashboard-nav";

export function DashboardShell({ children }: { children: ReactNode }) {
  return (
    <div className="bg-muted/40 text-foreground flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1 py-10">
        <Container className="grid gap-8 lg:grid-cols-[220px_1fr]">
          <DashboardNav />
          <section className="border-border/60 bg-surface rounded-3xl border p-6 shadow-sm sm:p-8">
            {children}
          </section>
        </Container>
      </main>
    </div>
  );
}
