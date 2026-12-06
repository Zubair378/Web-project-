import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Checklist } from "@/components/Checklist";

export const metadata: Metadata = {
  title: "Checklist",
  description: "Interactive wedding planning checklist.",
};

export default function ChecklistPage() {
  return (
    <main className="page-shell">
      <PageHeader
        eyebrow="ONE THING AT A TIME"
        title="The little details."
        description="Tick each task as it falls into place. The magic is in the details."
      />
      <Checklist />
    </main>
  );
}
