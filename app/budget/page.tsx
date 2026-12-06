import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/access";
import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { BudgetTracker } from "@/components/BudgetTracker";

export const metadata: Metadata = {
  title: "Budget",
  description: "Track and manage the wedding budget.",
};

export default async function BudgetPage() {
  const user = await requireUser("/budget");
  const items = await prisma.budgetItem.findMany({
    where: { ownerId: user.id }, select: { id: true, category: true, amount: true }, orderBy: { id: "desc" },
  });

  return (
    <main className="page-shell">
      <PageHeader
        eyebrow="THE FINER DETAILS"
        title="A beautiful balance."
        description="Keep the numbers in harmony with the day you've imagined."
      />
      <BudgetTracker initialItems={items} defaultTarget={user.budgetTarget} />
    </main>
  );
}
