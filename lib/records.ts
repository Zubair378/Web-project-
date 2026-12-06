import type { Prisma } from "@prisma/client";

export const guestFields = {
  id: true,
  name: true,
  email: true,
  side: true,
  status: true,
  table: true,
  partySize: true,
  notes: true,
} satisfies Prisma.GuestSelect;

export const vendorFields = {
  id: true,
  name: true,
  type: true,
  price: true,
  status: true,
  rating: true,
} satisfies Prisma.VendorSelect;

export const venueFields = {
  id: true,
  slug: true,
  name: true,
  location: true,
  region: true,
  category: true,
  image: true,
  imageAlt: true,
  description: true,
  detail: true,
  enquiryUrl: true,
  sourceName: true,
} satisfies Prisma.VenueSelect;
