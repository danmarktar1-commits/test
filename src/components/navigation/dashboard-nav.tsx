"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

const dashboardLinks = [
  { href: "/dashboard", label: "Overview" },
  { href: "/pricing", label: "Billing" },
  { href: "/checkout", label: "Upgrade" },
];

export function DashboardNav() {
  const pathname = usePathname();

  return (
    <aside className="border-border/60 bg-surface h-max rounded-3xl border p-4 shadow-sm sm:p-6">
      <nav className="grid gap-2 text-sm font-medium">
        {dashboardLinks.map((link) => {
          const isActive = pathname.startsWith(link.href);

          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center justify-between rounded-full px-4 py-2 transition-colors",
                isActive
                  ? "bg-brand text-white shadow-sm"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              {link.label}
              <span aria-hidden className="text-xs text-white/70">
                {isActive ? "•" : ""}
              </span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
