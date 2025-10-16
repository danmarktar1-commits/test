import Link from "next/link";

import { MainNav } from "@/components/navigation/main-nav";
import { Container } from "@/components/layout/container";

export function SiteHeader() {
  return (
    <header className="border-border/60 bg-surface/90 sticky top-0 z-40 border-b backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="group text-foreground flex items-center gap-2 text-base font-semibold tracking-tight"
          >
            <span className="bg-brand flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold text-white uppercase shadow-sm transition-transform group-hover:scale-105">
              NX
            </span>
            <span className="hidden sm:inline-block">NextWave</span>
          </Link>
          <MainNav className="hidden md:flex" />
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="text-muted-foreground hover:text-foreground hidden text-sm font-medium transition md:inline-block"
          >
            Sign in
          </Link>
          <Link
            href="/checkout"
            className="bg-brand hover:bg-brand-600 focus-visible:outline-brand-600 inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-semibold text-white shadow-sm transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            Start free trial
          </Link>
        </div>
      </Container>
      <Container className="pt-0 pb-3 md:hidden">
        <MainNav className="flex-wrap gap-4" />
      </Container>
    </header>
  );
}
