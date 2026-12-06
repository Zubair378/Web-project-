"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const enquiry = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().toLowerCase().max(254).email(),
  subject: z.enum([
    "Swiss Venue Consultation",
    "Guest List & Seating Help",
    "Vendor & Budget Planning",
    "General Question",
  ]),
  message: z.string().trim().min(10).max(2000),
});

export async function submitEnquiry(input: unknown) {
  const result = enquiry.safeParse(input);
  if (!result.success) return { error: "Check your name, email, subject and message." };

  try {
    await prisma.enquiry.create({ data: result.data, select: { id: true } });
    revalidatePath("/admin");
    return { saved: true };
  } catch (error) {
    console.error("Enquiry could not be saved", error);
    return { error: "Your enquiry could not be saved. Try again shortly." };
  }
}
