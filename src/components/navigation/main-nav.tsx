"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

type MainNavProps = {
  className?: string;
  orientation?: "horizontal" | "vertical";
};

const links = [
  { href: "/", label: "Home" },
  { href: "/pricing", label: "Pricing" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/checkout", label: "Checkout" },
];

export function MainNav({ className, orientation = "horizontal" }: MainNavProps) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname.startsWith(href);
  };

  return (
    <nav
      className={cn(
        "flex items-center gap-5 text-sm font-medium",
        orientation === "vertical" && "flex-col items-start gap-3",
        className,
      )}
    >
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={cn(
            "transition-colors",
            isActive(link.href) ? "text-foreground" : "text-muted-foreground hover:text-foreground",
          )}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
