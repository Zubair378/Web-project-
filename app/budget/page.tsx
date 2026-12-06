import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { BudgetTracker } from "@/components/BudgetTracker";

export const metadata: Metadata = {
  title: "Budget",
  description: "Track and manage the wedding budget.",
};

export default function BudgetPage() {
  return (
    <main className="page-shell">
      <PageHeader
        eyebrow="THE FINER DETAILS"
        title="A beautiful balance."
        description="Keep the numbers in harmony with the day you've imagined."
      />
      <BudgetTracker />
    </main>
  );
}
