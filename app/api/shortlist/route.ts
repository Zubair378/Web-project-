import { userApi } from "@/lib/api";
import { prisma } from "@/lib/prisma";
import { venueFields } from "@/lib/records";

export function GET() {
  return userApi(async (user) => {
    const record = await prisma.user.findUniqueOrThrow({
      where: { id: user.id },
      select: { venues: { select: venueFields } },
    });

    return Response.json({ items: record.venues });
  });
}
