import Link from "next/link";

import { signupAction } from "@/app/(auth)/actions";
import { SignupForm } from "@/components/forms/signup-form";

export default function SignupPage() {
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
          maxWidth: 460,
          backgroundColor: "white",
          borderRadius: "1rem",
          padding: "2.75rem",
          boxShadow: "0 20px 45px rgba(15, 23, 42, 0.08)",
          display: "flex",
          flexDirection: "column",
          gap: "1.5rem",
        }}
      >
        <div>
          <h1 style={{ fontSize: "2rem", fontWeight: 700, marginBottom: "0.5rem" }}>
            Create your account
          </h1>
          <p style={{ color: "#64748b", margin: 0 }}>
            Start your journey in minutes. You&apos;ll be redirected to your dashboard once you are in.
          </p>
        </div>

        <SignupForm action={signupAction} />

        <p style={{ fontSize: "0.95rem", margin: 0, color: "#475569" }}>
          Already have an account?{" "}
          <Link href="/login" style={{ color: "#2563eb", fontWeight: 600 }}>
            Log in instead
          </Link>
        </p>
      </div>
    </main>
  );
}
