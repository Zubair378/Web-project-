import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/access";
import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Checklist } from "@/components/Checklist";

export const metadata: Metadata = {
  title: "Checklist",
  description: "Interactive wedding planning checklist.",
};

export default async function ChecklistPage() {
  const user = await requireUser("/checklist");
  const tasks = await prisma.task.findMany({
    where: { ownerId: user.id }, select: { id: true, title: true, category: true, done: true }, orderBy: { id: "desc" },
  });

  return (
    <main className="page-shell">
      <PageHeader
        eyebrow="ONE THING AT A TIME"
        title="The little details."
        description="Tick each task as it falls into place. The magic is in the details."
      />
      <Checklist initialList={tasks} />
    </main>
  );
}
