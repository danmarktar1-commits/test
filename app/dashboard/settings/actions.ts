'use server';

import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { profileSchema } from "@/lib/validators";

export type ProfileActionState = {
  success?: string;
  error?: string;
  fieldErrors?: Partial<Record<"name" | "currentPassword" | "newPassword", string>>;
};

export async function updateProfileAction(
  _prevState: ProfileActionState | undefined,
  formData: FormData,
): Promise<ProfileActionState> {
  const session = await auth();

  if (!session?.user) {
    return { error: "You must be signed in to update your profile." };
  }

  const parsed = profileSchema.safeParse({
    name: typeof formData.get("name") === "string" ? formData.get("name")?.trim() : "",
    currentPassword:
      typeof formData.get("currentPassword") === "string"
        ? (formData.get("currentPassword") as string)
        : undefined,
    newPassword:
      typeof formData.get("newPassword") === "string"
        ? (formData.get("newPassword") as string)
        : undefined,
  });

  if (!parsed.success) {
    const flattened = parsed.error.flatten().fieldErrors;
    const fieldErrors: Record<string, string> = {};

    for (const [key, value] of Object.entries(flattened)) {
      if (value && value.length > 0) {
        fieldErrors[key] = value[0];
      }
    }

    return { fieldErrors: fieldErrors as ProfileActionState["fieldErrors"] };
  }

  const { name, currentPassword, newPassword } = parsed.data;

  const user = await prisma.user.findUnique({ where: { id: session.user.id } });

  if (!user) {
    return { error: "We could not find your user record." };
  }

  const updates: { name?: string; hashedPassword?: string | null } = {};

  if (name && name !== user.name) {
    updates.name = name;
  }

  if (newPassword) {
    if (user.hashedPassword) {
      if (!currentPassword) {
        return {
          fieldErrors: { currentPassword: "Current password is required to set a new password." },
        };
      }

      const matches = await bcrypt.compare(currentPassword, user.hashedPassword);

      if (!matches) {
        return {
          fieldErrors: { currentPassword: "Current password does not match." },
        };
      }
    }

    updates.hashedPassword = await bcrypt.hash(newPassword, 12);
  }

  if (Object.keys(updates).length === 0) {
    return { success: "You're already up to date!" };
  }

  await prisma.user.update({
    where: { id: user.id },
    data: updates,
  });

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/settings");

  return { success: "Profile updated successfully." };
}
