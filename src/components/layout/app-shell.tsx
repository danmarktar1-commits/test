import type { ReactNode } from "react";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

type AppShellProps = {
  children: ReactNode;
  withFooter?: boolean;
};

export function AppShell({ children, withFooter = true }: AppShellProps) {
  return (
    <div className="bg-background text-foreground flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      {withFooter ? <SiteFooter /> : null}
    </div>
  );
}
