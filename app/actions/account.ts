"use server";

import { AuthError } from "next-auth";
import { hash } from "bcryptjs";
import { Prisma } from "@prisma/client";
import { redirect } from "next/navigation";
import { signIn, signOut } from "@/auth";
import { requireUser } from "@/lib/access";
import { prisma } from "@/lib/prisma";
import { loginInput, registrationInput, safeCallback } from "@/lib/validation";

export type FormState = { error: string };

export async function register(_previous: FormState, form: FormData): Promise<FormState> {
  const parsed = registrationInput.safeParse(Object.fromEntries(form));
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const { name, email, password } = parsed.data;
  try {
    await prisma.user.create({
      data: { name, email, passwordHash: await hash(password, 12), venueIds: [] },
      select: { id: true },
    });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return { error: "An account already exists for that email address." };
    }
    console.error("Registration failed", error);
    return { error: "Registration is unavailable right now. Try again shortly." };
  }

  const query = new URLSearchParams({ registered: "1", callbackUrl: safeCallback(form.get("callbackUrl")) });
  redirect("/login?" + query);
}

export async function login(_previous: FormState, form: FormData): Promise<FormState> {
  const parsed = loginInput.safeParse(Object.fromEntries(form));
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  try {
    await signIn("credentials", { ...parsed.data, redirectTo: safeCallback(form.get("callbackUrl")) });
  } catch (error) {
    if (error instanceof AuthError) {
      if (error.type === "CredentialsSignin") return { error: "Incorrect email or password." };
      return { error: "Sign-in is unavailable right now. Try again shortly." };
    }
    throw error;
  }

  return { error: "" };
}

export async function logout() {
  await requireUser();
  await signOut({ redirectTo: "/" });
}
