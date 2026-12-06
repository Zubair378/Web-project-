import type { Prisma } from "@prisma/client";
import { userApi } from "@/lib/api";
import { prisma } from "@/lib/prisma";
import { guestFields } from "@/lib/records";
import { guestInput, guestQuery } from "@/lib/validation";

export function GET(request: Request) {
  return userApi(async (user) => {
    const query = guestQuery.parse(Object.fromEntries(new URL(request.url).searchParams));
    const where: Prisma.GuestWhereInput = { ownerId: user.id, side: query.side, status: query.status };

    if (query.q) {
      where.OR = [
        { name: { contains: query.q, mode: "insensitive" } },
        { email: { contains: query.q, mode: "insensitive" } },
      ];
    }

    const pageSize = 20;
    const [items, total] = await Promise.all([
      prisma.guest.findMany({
        where,
        select: guestFields,
        orderBy: [{ createdAt: "desc" }, { id: "desc" }],
        skip: (query.page - 1) * pageSize,
        take: pageSize,
      }),
      prisma.guest.count({ where }),
    ]);

    return Response.json({ items, total, page: query.page, pageSize });
  });
}

export function POST(request: Request) {
  return userApi(async (user) => {
    const input = guestInput.parse(await request.json());
    const guest = await prisma.guest.create({
      data: { ...input, ownerId: user.id },
      select: guestFields,
    });
    return Response.json(guest, { status: 201 });
  });
}
