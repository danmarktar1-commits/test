'use server';

import { revalidatePath } from "next/cache";

import { auth, signOut } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function signOutAction() {
  await signOut({ redirectTo: "/" });
}

export async function completeOnboardingAction() {
  const session = await auth();

  if (!session?.user) {
    throw new Error("You must be signed in to complete onboarding.");
  }

  await prisma.user.update({
    where: { id: session.user.id },
    data: { onboardingCompleted: true },
  });

  revalidatePath("/dashboard");
}
