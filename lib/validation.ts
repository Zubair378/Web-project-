import { z } from "zod";

const email = z.string().trim().toLowerCase().max(254).email("Enter a valid email address.");
const password = z.string().min(1, "Enter your password.").refine(
  (value) => new TextEncoder().encode(value).length <= 72,
  "Use a password of at most 72 bytes.",
);

export const loginInput = z.object({ email, password });
export const registrationInput = loginInput.extend({
  name: z.string().trim().min(1, "Enter your name.").max(80),
  password: password.refine((value) => value.length >= 8, "Use at least 8 characters."),
});

export const guestSide = z.enum(["Family", "Friends", "Work"]);
export const guestStatus = z.enum(["Confirmed", "Pending", "Declined"]);
export const objectId = z.string().regex(/^[0-9a-f]{24}$/i, "Invalid record ID.");
const guestFields = z.object({
  name: z.string().trim().min(1, "Enter the guest's name.").max(80),
  email,
  side: guestSide,
  status: guestStatus,
  table: z.string().trim().max(35),
});
export const guestInput = guestFields.extend({
  status: guestStatus.default("Pending"),
  table: guestFields.shape.table.default("TBD"),
});
export const guestUpdateInput = guestFields.partial().strict().refine(
  (value) => Object.keys(value).length > 0, "Enter at least one guest field.",
);
export const guestQuery = z.object({
  q: z.string().trim().max(80).default(""),
  side: guestSide.optional(),
  status: guestStatus.optional(),
  page: z.coerce.number().int().min(1).max(1000).default(1),
});
export const taskInput = z.object({
  title: z.string().trim().min(1, "Enter a task title.").max(100),
  category: z.string().trim().min(1).max(35),
});
export const moneyInput = z.coerce.number().int().min(1).max(100_000_000);
export const budgetInput = z.object({
  category: z.string().trim().min(1, "Enter a category.").max(45),
  amount: moneyInput,
});
export const vendorInput = z.object({
  name: z.string().trim().min(1, "Enter a vendor name.").max(80),
  type: z.string().trim().min(1).max(45),
  price: moneyInput,
  status: z.enum(["Booked", "Shortlisted", "Considering"]),
  rating: z.string().trim().regex(/^(?:[0-4](?:\.\d)?|5(?:\.0)?)$/, "Enter a rating from 0 to 5."),
});
export const rsvpInput = z.object({
  email,
  name: guestFields.shape.name,
  status: z.enum(["Confirmed", "Declined"]),
  partySize: z.coerce.number().int().min(1).max(6),
  notes: z.string().trim().max(300),
});

export function safeCallback(value: unknown) {
  if (typeof value !== "string" || !value.startsWith("/") || value.startsWith("//")) {
    return "/dashboard";
  }

  const base = "https://ever-after.invalid";
  const url = new URL(value, base);
  if (url.origin !== base || ["/login", "/register"].includes(url.pathname)) {
    return "/dashboard";
  }
  return url.pathname + url.search;
}
