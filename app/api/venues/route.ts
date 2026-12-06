import { api } from "@/lib/api";
import { prisma } from "@/lib/prisma";
import { venueFields } from "@/lib/records";

export function GET() {
  return api(async () => {
    const items = await prisma.venue.findMany({ select: venueFields, orderBy: { id: "asc" } });
    return Response.json({ items });
  });
}
