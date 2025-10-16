import Link from "next/link";

import { forgotPasswordAction } from "@/app/(auth)/actions";
import { ForgotPasswordForm } from "@/components/forms/forgot-password-form";

export default function ForgotPasswordPage() {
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
          <h1 style={{ fontSize: "2rem", fontWeight: 700, marginBottom: "0.5rem" }}>
            Forgot password
          </h1>
          <p style={{ color: "#64748b", margin: 0 }}>
            We&apos;ll send a secure magic login link to your inbox. This doubles as our passwordless
            recovery flow.
          </p>
        </div>

        <ForgotPasswordForm action={forgotPasswordAction} />

        <p style={{ fontSize: "0.95rem", margin: 0 }}>
          Never mind?{' '}
          <Link href="/login" style={{ color: "#2563eb" }}>
            Back to login
          </Link>
        </p>
      </div>
    </main>
  );
}
