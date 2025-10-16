import { redirect } from "next/navigation";

import { auth } from "@/auth";
import { OnboardingChecklist } from "@/components/onboarding-checklist";
import { prisma } from "@/lib/prisma";

export default async function DashboardPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      id: true,
      name: true,
      email: true,
      onboardingCompleted: true,
      hashedPassword: true,
    },
  });

  if (!user) {
    redirect("/login");
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
      <section
        style={{
          backgroundColor: "white",
          padding: "2rem",
          borderRadius: "1.25rem",
          boxShadow: "0 15px 35px rgba(15, 23, 42, 0.08)",
          display: "flex",
          flexDirection: "column",
          gap: "0.75rem",
        }}
      >
        <h1 style={{ margin: 0, fontSize: "1.75rem", fontWeight: 700 }}>
          Hey {user.name ?? session.user.email}, welcome back 👋
        </h1>
        <p style={{ margin: 0, color: "#475569", fontSize: "1rem", lineHeight: 1.6 }}>
          This is your central hub for everything happening on the platform. Complete the onboarding
          checklist to unlock tips tailored to your workflows.
        </p>
      </section>

      <OnboardingChecklist
        user={{
          name: user.name,
          email: user.email,
          onboardingCompleted: user.onboardingCompleted,
          hasPassword: Boolean(user.hashedPassword),
        }}
      />
    </div>
  );
}
