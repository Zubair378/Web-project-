import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { GuestManager } from "@/components/GuestManager";

export const metadata: Metadata = {
  title: "Guest Book",
  description: "Manage wedding guests, search by side or status, and add new guests.",
};

export default function GuestsPage() {
  return (
    <main className="page-shell">
      <PageHeader
        eyebrow="THE PEOPLE WE LOVE"
        title="The guest book."
        description="Every seat holds a story. Keep your favourite people in the picture."
      />
      <GuestManager />
    </main>
  );
}
