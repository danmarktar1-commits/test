'use server';

import { AuthError } from "next-auth";
import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";

import { signIn } from "@/auth";
import { prisma } from "@/lib/prisma";
import {
  forgotPasswordSchema,
  signinSchema,
  signupSchema,
} from "@/lib/validators";

export type AuthActionState = {
  error?: string;
  success?: string;
};

export async function loginAction(_: AuthActionState | undefined, formData: FormData) {
  const parsed = signinSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return {
      error: Object.values(parsed.error.flatten().fieldErrors).flat().join(" \n") ||
        "Unable to sign in with the provided credentials",
    } satisfies AuthActionState;
  }

  const { email, password } = parsed.data;

  const callbackUrlRaw = formData.get("callbackUrl");
  const callbackUrl =
    typeof callbackUrlRaw === "string" && callbackUrlRaw.startsWith("/")
      ? callbackUrlRaw
      : "/dashboard";

  try {
    await signIn("credentials", {
      email,
      password,
      redirectTo: callbackUrl,
    });
  } catch (error) {
    if (error instanceof AuthError) {
      if (error.type === "CredentialsSignin") {
        return { error: "Invalid email or password" } satisfies AuthActionState;
      }

      return {
        error: "We were unable to sign you in. Please try again.",
      } satisfies AuthActionState;
    }

    throw error;
  }

  return { success: "Logged in" } satisfies AuthActionState;
}

export async function signupAction(_: AuthActionState | undefined, formData: FormData) {
  const parsed = signupSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return {
      error: Object.values(parsed.error.flatten().fieldErrors).flat().join(" \n") ||
        "Please review the information and try again",
    } satisfies AuthActionState;
  }

  const { name, email, password } = parsed.data;

  const existingUser = await prisma.user.findUnique({ where: { email } });

  if (existingUser) {
    return {
      error: "An account with this email already exists",
    } satisfies AuthActionState;
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  await prisma.user.create({
    data: {
      name,
      email,
      hashedPassword,
    },
  });

  try {
    await signIn("credentials", {
      email,
      password,
      redirectTo: "/dashboard",
    });
  } catch (error) {
    if (error instanceof AuthError && error.type === "CredentialsSignin") {
      redirect("/login");
    }

    throw error;
  }

  return { success: "Account created" } satisfies AuthActionState;
}

export async function forgotPasswordAction(
  _: AuthActionState | undefined,
  formData: FormData,
) {
  const parsed = forgotPasswordSchema.safeParse({ email: formData.get("email") });

  if (!parsed.success) {
    return {
      error: parsed.error.flatten().formErrors.join(" \n") ||
        "Please enter the email address associated with your account",
    } satisfies AuthActionState;
  }

  const { email } = parsed.data;

  try {
    await signIn("email", {
      email,
      redirect: false,
    });
  } catch (error) {
    if (error instanceof AuthError && error.type !== "CallbackRouteError") {
      return {
        error: "We had trouble sending you a magic link. Please try again later.",
      } satisfies AuthActionState;
    }
  }

  return {
    success: "If an account exists for that email, we just sent a magic login link. Check your inbox (or console in development).",
  } satisfies AuthActionState;
}
