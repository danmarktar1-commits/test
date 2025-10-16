'use client';

import { useEffect } from "react";
import { useFormState } from "react-dom";

import type { ProfileActionState } from "@/app/dashboard/settings/actions";

type UpdateProfileAction = (
  state: ProfileActionState | undefined,
  formData: FormData,
) => Promise<ProfileActionState>;

const initialState: ProfileActionState = {};

interface ProfileFormProps {
  action: UpdateProfileAction;
  defaultValues: {
    name: string | null;
    hasPassword: boolean;
  };
}

export function ProfileForm({ action, defaultValues }: ProfileFormProps) {
  const [state, formAction] = useFormState(action, initialState);

  useEffect(() => {
    if (state?.success) {
      const timeout = setTimeout(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [state?.success]);

  return (
    <form
      action={formAction}
      style={{ display: "flex", flexDirection: "column", gap: "1.25rem", width: "100%" }}
    >
      {state?.error ? (
        <div
          style={{
            backgroundColor: "#fee2e2",
            color: "#b91c1c",
            borderRadius: "0.9rem",
            padding: "0.75rem 1rem",
            fontSize: "0.9rem",
          }}
        >
          {state.error}
        </div>
      ) : null}

      {state?.success ? (
        <div
          style={{
            backgroundColor: "#dcfce7",
            color: "#166534",
            borderRadius: "0.9rem",
            padding: "0.75rem 1rem",
            fontSize: "0.9rem",
          }}
        >
          {state.success}
        </div>
      ) : null}

      <label style={{ display: "flex", flexDirection: "column", gap: "0.35rem", fontWeight: 500 }}>
        Full name
        <input
          name="name"
          type="text"
          defaultValue={defaultValues.name ?? ""}
          placeholder="Jane Doe"
          minLength={2}
          style={{
            padding: "0.8rem 1rem",
            borderRadius: "0.85rem",
            border: "1px solid #cbd5f5",
            fontSize: "1rem",
          }}
        />
        {state?.fieldErrors?.name ? (
          <span style={{ color: "#b91c1c", fontSize: "0.85rem" }}>{state.fieldErrors.name}</span>
        ) : null}
      </label>

      <fieldset
        style={{
          border: "1px solid #e2e8f0",
          borderRadius: "0.9rem",
          padding: "1.25rem",
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
        }}
      >
        <legend style={{ padding: "0 0.5rem", fontWeight: 600, fontSize: "1rem" }}>
          Password
        </legend>
        <p style={{ margin: 0, color: "#64748b", fontSize: "0.9rem", lineHeight: 1.5 }}>
          {defaultValues.hasPassword
            ? "Set a new password by confirming your current one."
            : "You haven't set a password yet. Choose one now to enable credential logins."}
        </p>

        {defaultValues.hasPassword ? (
          <label
            style={{ display: "flex", flexDirection: "column", gap: "0.35rem", fontWeight: 500 }}
          >
            Current password
            <input
              name="currentPassword"
              type="password"
              placeholder="Current password"
              style={{
                padding: "0.75rem 1rem",
                borderRadius: "0.75rem",
                border: "1px solid #cbd5f5",
                fontSize: "1rem",
              }}
            />
            {state?.fieldErrors?.currentPassword ? (
              <span style={{ color: "#b91c1c", fontSize: "0.85rem" }}>
                {state.fieldErrors.currentPassword}
              </span>
            ) : null}
          </label>
        ) : null}

        <label style={{ display: "flex", flexDirection: "column", gap: "0.35rem", fontWeight: 500 }}>
          {defaultValues.hasPassword ? "New password" : "Create a password"}
          <input
            name="newPassword"
            type="password"
            placeholder="At least 8 characters"
            minLength={8}
            style={{
              padding: "0.75rem 1rem",
              borderRadius: "0.75rem",
              border: "1px solid #cbd5f5",
              fontSize: "1rem",
            }}
          />
          {state?.fieldErrors?.newPassword ? (
            <span style={{ color: "#b91c1c", fontSize: "0.85rem" }}>{state.fieldErrors.newPassword}</span>
          ) : null}
        </label>
      </fieldset>

      <button
        type="submit"
        style={{
          backgroundColor: "#2563eb",
          color: "white",
          border: "none",
          padding: "0.95rem 1rem",
          borderRadius: "0.9rem",
          fontWeight: 600,
          cursor: "pointer",
        }}
      >
        Save changes
      </button>
    </form>
  );
}
