import { userApi } from "@/lib/api";
import { prisma } from "@/lib/prisma";

export function GET() {
  return userApi(async (user) => {
    const items = await prisma.budgetItem.findMany({
      where: { ownerId: user.id },
      select: { id: true, category: true, amount: true },
      orderBy: { id: "desc" },
    });
    return Response.json({ target: user.budgetTarget, items });
  });
}
