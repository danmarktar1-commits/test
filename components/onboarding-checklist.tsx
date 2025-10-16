import Link from "next/link";

import { completeOnboardingAction } from "@/app/dashboard/actions";

interface OnboardingChecklistProps {
  user: {
    name: string | null | undefined;
    email: string | null | undefined;
    onboardingCompleted: boolean;
    hasPassword: boolean;
  };
}

export function OnboardingChecklist({ user }: OnboardingChecklistProps) {
  const tasks = [
    {
      id: "profile",
      title: "Complete your profile",
      description: "Add your name so teammates know who you are.",
      completed: Boolean(user.name && user.name.trim().length >= 2),
      cta: {
        label: "Update profile",
        href: "/dashboard/settings",
      },
    },
    {
      id: "security",
      title: "Secure your account",
      description: "Set a strong password that only you know.",
      completed: user.hasPassword,
      cta: {
        label: "Update password",
        href: "/dashboard/settings",
      },
    },
    {
      id: "mark-complete",
      title: "Review the checklist",
      description: "Once you feel comfortable, mark yourself as onboarded.",
      completed: user.onboardingCompleted,
    },
  ] as const;

  const completedCount = tasks.filter((task) => task.completed).length;
  const progress = Math.round((completedCount / tasks.length) * 100);

  return (
    <section
      style={{
        backgroundColor: "white",
        padding: "2rem",
        borderRadius: "1.25rem",
        boxShadow: "0 15px 40px rgba(15, 23, 42, 0.08)",
        display: "flex",
        flexDirection: "column",
        gap: "1.5rem",
      }}
    >
      <header style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2 style={{ margin: 0, fontSize: "1.5rem", fontWeight: 700 }}>Getting started</h2>
          <span style={{ fontWeight: 600, color: "#2563eb" }}>{progress}%</span>
        </div>
        <div
          style={{
            width: "100%",
            height: 8,
            borderRadius: 9999,
            backgroundColor: "#e2e8f0",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${progress}%`,
              height: "100%",
              background: "linear-gradient(90deg, #2563eb, #38bdf8)",
            }}
          />
        </div>
        <p style={{ margin: 0, color: "#475569", lineHeight: 1.6 }}>
          Do a quick lap around the product to set yourself up for success. These tasks are optional but
          highly recommended.
        </p>
      </header>

      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        {tasks.map((task) => (
          <article
            key={task.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              gap: "1.5rem",
              padding: "1.1rem 1.25rem",
              borderRadius: "1rem",
              border: "1px solid #e2e8f0",
              backgroundColor: task.completed ? "#f1f5f9" : "white",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
              <strong style={{ fontSize: "1rem" }}>{task.title}</strong>
              <span style={{ color: "#64748b", fontSize: "0.95rem", lineHeight: 1.5 }}>
                {task.description}
              </span>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
              <span
                aria-hidden
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: "50%",
                  backgroundColor: task.completed ? "#22c55e" : "#cbd5e1",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "white",
                  fontSize: "0.75rem",
                  fontWeight: 700,
                }}
              >
                {task.completed ? "✓" : ""}
              </span>

              {task.cta ? (
                <Link
                  href={task.cta.href}
                  style={{
                    color: "#2563eb",
                    fontWeight: 600,
                    fontSize: "0.9rem",
                  }}
                >
                  {task.cta.label}
                </Link>
              ) : null}
            </div>
          </article>
        ))}
      </div>

      {!user.onboardingCompleted ? (
        <form action={completeOnboardingAction}>
          <button
            type="submit"
            style={{
              marginTop: "0.75rem",
              backgroundColor: "#16a34a",
              color: "white",
              padding: "0.85rem 1.5rem",
              borderRadius: "0.9rem",
              border: "none",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            I&apos;m all set!
          </button>
        </form>
      ) : null}
    </section>
  );
}
