import Link from "next/link";

import { loginAction } from "@/app/(auth)/actions";
import { LoginForm } from "@/components/forms/login-form";

interface LoginPageProps {
  searchParams?: Record<string, string | string[]>;
}

export default function LoginPage({ searchParams }: LoginPageProps) {
  const callbackUrlParam = searchParams?.callbackUrl;
  const callbackUrl = Array.isArray(callbackUrlParam)
    ? callbackUrlParam[0]
    : typeof callbackUrlParam === "string"
      ? callbackUrlParam
      : undefined;

  return (
    <main
      style={{
        flex: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "4rem 1rem",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 420,
          backgroundColor: "white",
          borderRadius: "1rem",
          padding: "2.5rem",
          boxShadow: "0 20px 45px rgba(15, 23, 42, 0.08)",
          display: "flex",
          flexDirection: "column",
          gap: "1.5rem",
        }}
      >
        <div>
          <h1 style={{ fontSize: "2rem", fontWeight: 700, marginBottom: "0.5rem" }}>Log in</h1>
          <p style={{ color: "#64748b", margin: 0 }}>
            Welcome back! Enter your credentials to access your dashboard.
          </p>
        </div>

        <LoginForm action={loginAction} callbackUrl={callbackUrl} />

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.95rem" }}>
          <Link href="/forgot-password" style={{ color: "#2563eb" }}>
            Forgot password?
          </Link>
          <Link href="/signup" style={{ color: "#2563eb" }}>
            Need an account?
          </Link>
        </div>
      </div>
    </main>
  );
}
