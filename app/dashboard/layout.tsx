import Link from "next/link";
import { ReactNode } from "react";

import { auth } from "@/auth";
import { AccountMenu } from "@/components/account-menu";

import { signOutAction } from "./actions";

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const session = await auth();

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f8fafc" }}>
      <header
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "1.25rem 2.5rem",
          borderBottom: "1px solid #e2e8f0",
          backgroundColor: "white",
          position: "sticky",
          top: 0,
          zIndex: 20,
        }}
      >
        <Link href="/dashboard" style={{ fontWeight: 700, fontSize: "1.15rem" }}>
          Acme Dashboard
        </Link>

        {session?.user ? (
          <AccountMenu user={session.user} onSignOut={signOutAction} />
        ) : (
          <Link
            href="/login"
            style={{
              backgroundColor: "#2563eb",
              color: "white",
              padding: "0.65rem 1.15rem",
              borderRadius: "9999px",
              fontWeight: 600,
            }}
          >
            Log in
          </Link>
        )}
      </header>

      <main style={{ padding: "2.5rem", maxWidth: 960, margin: "0 auto" }}>{children}</main>
    </div>
  );
}
