import { userApi } from "@/lib/api";
import { prisma } from "@/lib/prisma";

export function GET() {
  return userApi(async (user) => {
    const items = await prisma.task.findMany({
      where: { ownerId: user.id },
      select: { id: true, title: true, category: true, done: true },
      orderBy: { id: "desc" },
    });
    return Response.json({ items });
  });
}
