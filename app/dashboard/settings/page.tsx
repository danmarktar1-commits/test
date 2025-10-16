import { redirect } from "next/navigation";

import { auth } from "@/auth";
import { ProfileForm } from "@/components/forms/profile-form";
import { prisma } from "@/lib/prisma";

import { updateProfileAction } from "./actions";

export default async function SettingsPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      name: true,
      email: true,
      hashedPassword: true,
    },
  });

  if (!user) {
    redirect("/login");
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.75rem" }}>
      <header>
        <h1 style={{ margin: 0, fontSize: "1.8rem", fontWeight: 700 }}>Profile settings</h1>
        <p style={{ marginTop: "0.5rem", color: "#475569", lineHeight: 1.6 }}>
          Manage the essentials that identify you across the workspace and keep your account secure.
        </p>
      </header>

      <section
        style={{
          backgroundColor: "white",
          borderRadius: "1.1rem",
          boxShadow: "0 15px 35px rgba(15, 23, 42, 0.08)",
          padding: "2.25rem",
          maxWidth: 640,
        }}
      >
        <ProfileForm
          action={updateProfileAction}
          defaultValues={{ name: user.name, hasPassword: Boolean(user.hashedPassword) }}
        />
      </section>
    </div>
  );
}
