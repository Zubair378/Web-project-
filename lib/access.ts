import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function currentUser() {
  const session = await auth();
  if (!session?.user?.id) return null;

  return prisma.user.findUnique({
    where: { id: session.user.id },
    select: { id: true, name: true, email: true, role: true, budgetTarget: true },
  });
}

export async function requireUser(callbackUrl = "/dashboard") {
  const user = await currentUser();
  if (!user) redirect("/login?callbackUrl=" + encodeURIComponent(callbackUrl));
  return user;
}

export async function requireAdmin() {
  const user = await requireUser("/admin");
  if (user.role !== "ADMIN") redirect("/dashboard?denied=1");
  return user;
}
