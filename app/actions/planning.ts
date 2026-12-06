"use server";

import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { currentUser } from "@/lib/access";
import { prisma } from "@/lib/prisma";
import { guestFields } from "@/lib/records";
import {
  budgetInput, guestInput, guestUpdateInput, moneyInput, objectId, rsvpInput, taskInput,
} from "@/lib/validation";

async function change<T>(
  page: string,
  run: (userId: string) => Promise<T>,
): Promise<{ data: T } | { error: string }> {
  try {
    const user = await currentUser();
    if (!user) return { error: "Sign in again to save your changes." };

    const data = await run(user.id);
    revalidatePath(page);
    revalidatePath("/dashboard");
    return { data };
  } catch (error) {
    if (error instanceof z.ZodError) return { error: error.issues[0].message };
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === "P2025") return { error: "Record not found." };
      if (error.code === "P2002") return { error: "That email is already in your guest book." };
    }
    console.error("Planning update failed", error);
    return { error: "Your change could not be saved. Try again shortly." };
  }
}

export async function addGuest(input: unknown) {
  return change("/guests", (ownerId) => prisma.guest.create({
    data: { ...guestInput.parse(input), ownerId }, select: guestFields,
  }));
}

export async function editGuest(id: string, input: unknown) {
  return change("/guests", (ownerId) => prisma.guest.update({
    where: { id: objectId.parse(id), ownerId }, data: guestUpdateInput.parse(input),
    select: guestFields,
  }));
}

export async function removeGuest(id: string) {
  return change("/guests", (ownerId) => prisma.guest.delete({
    where: { id: objectId.parse(id), ownerId }, select: { id: true },
  }));
}

export async function addTask(input: unknown) {
  return change("/checklist", (ownerId) => prisma.task.create({
    data: { ...taskInput.parse(input), ownerId },
    select: { id: true, title: true, category: true, done: true },
  }));
}

export async function completeTask(id: string, done: boolean) {
  return change("/checklist", (ownerId) => prisma.task.update({
    where: { id: objectId.parse(id), ownerId }, data: { done: z.boolean().parse(done) },
    select: { id: true, title: true, category: true, done: true },
  }));
}

export async function addExpense(input: unknown) {
  return change("/budget", (ownerId) => prisma.budgetItem.create({
    data: { ...budgetInput.parse(input), ownerId }, select: { id: true, category: true, amount: true },
  }));
}

export async function removeExpense(id: string) {
  return change("/budget", (ownerId) => prisma.budgetItem.delete({
    where: { id: objectId.parse(id), ownerId }, select: { id: true },
  }));
}

export async function saveBudgetTarget(value: unknown) {
  return change("/budget", (id) => prisma.user.update({
    where: { id }, data: { budgetTarget: moneyInput.parse(value) }, select: { budgetTarget: true },
  }));
}

export async function recordRsvp(input: unknown) {
  return change("/guests", (ownerId) => {
    const data = rsvpInput.parse(input);
    if (data.status === "Declined") data.partySize = 0;

    return prisma.guest.update({
      where: { ownerId_email: { ownerId, email: data.email } },
      data,
      select: guestFields,
    });
  });
}

export async function saveVenue(id: string, shouldSave: boolean) {
  return change("/venues", (userId) => {
    const venueId = objectId.parse(id);
    const save = z.boolean().parse(shouldSave);

    return prisma.user.update({
      where: { id: userId },
      data: { venues: save ? { connect: { id: venueId } } : { disconnect: { id: venueId } } },
      select: { venueIds: true },
    });
  });
}
