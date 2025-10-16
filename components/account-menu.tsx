'use client';

import { useState } from "react";
import Link from "next/link";

interface AccountMenuProps {
  user: {
    name?: string | null;
    email?: string | null;
  };
  onSignOut: () => Promise<void>;
}

export function AccountMenu({ user, onSignOut }: AccountMenuProps) {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ position: "relative" }}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.75rem",
          padding: "0.65rem 1rem",
          borderRadius: "9999px",
          border: "1px solid #cbd5f5",
          backgroundColor: "white",
          cursor: "pointer",
        }}
      >
        <span
          style={{
            width: 36,
            height: 36,
            borderRadius: "50%",
            backgroundColor: "#2563eb",
            color: "white",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: 600,
          }}
          aria-hidden
        >
          {(user.name || user.email || "A").slice(0, 1).toUpperCase()}
        </span>
        <span style={{ display: "flex", flexDirection: "column", textAlign: "left" }}>
          <strong style={{ fontSize: "0.95rem" }}>{user.name ?? "Account"}</strong>
          <span style={{ fontSize: "0.75rem", color: "#64748b" }}>{user.email}</span>
        </span>
      </button>

      {open ? (
        <div
          style={{
            position: "absolute",
            top: "calc(100% + 0.5rem)",
            right: 0,
            backgroundColor: "white",
            borderRadius: "0.85rem",
            boxShadow: "0 15px 35px rgba(15, 23, 42, 0.14)",
            padding: "0.5rem 0",
            minWidth: 220,
            zIndex: 10,
          }}
        >
          <Link
            href="/dashboard/settings"
            onClick={() => setOpen(false)}
            style={{
              display: "block",
              padding: "0.65rem 1.25rem",
              color: "#0f172a",
              fontSize: "0.95rem",
            }}
          >
            Profile settings
          </Link>

          <form
            action={onSignOut}
            onSubmit={() => setOpen(false)}
          >
            <button
              type="submit"
              style={{
                display: "block",
                width: "100%",
                padding: "0.65rem 1.25rem",
                background: "none",
                border: "none",
                textAlign: "left",
                fontSize: "0.95rem",
                color: "#b91c1c",
                cursor: "pointer",
              }}
            >
              Sign out
            </button>
          </form>
        </div>
      ) : null}
    </div>
  );
}
