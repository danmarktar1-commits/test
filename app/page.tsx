import Link from "next/link";
import { auth } from "@/auth";

export default async function HomePage() {
  const session = await auth();

  return (
    <main
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "4rem 1.5rem",
        gap: "1.5rem",
        textAlign: "center",
      }}
    >
      <div style={{ maxWidth: 560 }}>
        <h1 style={{ fontSize: "2.75rem", marginBottom: "1rem", fontWeight: 700 }}>
          Welcome to Acme Platform
        </h1>
        <p style={{ fontSize: "1.125rem", lineHeight: 1.6, color: "#3a506b" }}>
          A modern starter that showcases how to wire up authentication, secure areas of your
          application, and help new users get started with a friendly onboarding checklist.
        </p>
      </div>

      <div style={{ display: "flex", gap: "1rem" }}>
        {session ? (
          <Link
            href="/dashboard"
            style={{
              backgroundColor: "#2563eb",
              color: "white",
              padding: "0.75rem 1.5rem",
              borderRadius: "0.75rem",
              fontWeight: 600,
            }}
          >
            Go to dashboard
          </Link>
        ) : (
          <>
            <Link
              href="/login"
              style={{
                backgroundColor: "#2563eb",
                color: "white",
                padding: "0.75rem 1.5rem",
                borderRadius: "0.75rem",
                fontWeight: 600,
              }}
            >
              Log in
            </Link>
            <Link
              href="/signup"
              style={{
                border: "1px solid #2563eb",
                color: "#2563eb",
                padding: "0.75rem 1.5rem",
                borderRadius: "0.75rem",
                fontWeight: 600,
              }}
            >
              Create account
            </Link>
          </>
        )}
      </div>
    </main>
  );
}
