'use client';

import { useFormState } from "react-dom";

import type { AuthActionState } from "@/app/(auth)/actions";

type SignupAction = (
  state: AuthActionState | undefined,
  formData: FormData,
) => Promise<AuthActionState>;

const initialState: AuthActionState = {};

export function SignupForm({ action }: { action: SignupAction }) {
  const [state, formAction] = useFormState(action, initialState);

  return (
    <form
      action={formAction}
      style={{ display: "flex", flexDirection: "column", gap: "1rem", width: "100%" }}
    >
      {state?.error ? (
        <div
          style={{
            backgroundColor: "#fee2e2",
            color: "#b91c1c",
            borderRadius: "0.75rem",
            padding: "0.75rem 1rem",
            fontSize: "0.9rem",
          }}
        >
          {state.error}
        </div>
      ) : null}

      <label style={{ display: "flex", flexDirection: "column", gap: "0.35rem", fontWeight: 500 }}>
        Name
        <input
          name="name"
          type="text"
          required
          placeholder="Your name"
          style={{
            padding: "0.75rem 1rem",
            borderRadius: "0.75rem",
            border: "1px solid #cbd5f5",
            fontSize: "1rem",
          }}
        />
      </label>

      <label style={{ display: "flex", flexDirection: "column", gap: "0.35rem", fontWeight: 500 }}>
        Email
        <input
          name="email"
          type="email"
          required
          placeholder="you@example.com"
          style={{
            padding: "0.75rem 1rem",
            borderRadius: "0.75rem",
            border: "1px solid #cbd5f5",
            fontSize: "1rem",
          }}
        />
      </label>

      <label style={{ display: "flex", flexDirection: "column", gap: "0.35rem", fontWeight: 500 }}>
        Password
        <input
          name="password"
          type="password"
          required
          placeholder="Create a password"
          minLength={8}
          style={{
            padding: "0.75rem 1rem",
            borderRadius: "0.75rem",
            border: "1px solid #cbd5f5",
            fontSize: "1rem",
          }}
        />
      </label>

      <button
        type="submit"
        style={{
          marginTop: "0.25rem",
          backgroundColor: "#2563eb",
          border: "none",
          color: "white",
          padding: "0.9rem 1rem",
          borderRadius: "0.75rem",
          fontWeight: 600,
          cursor: "pointer",
        }}
      >
        Create account
      </button>
    </form>
  );
}
