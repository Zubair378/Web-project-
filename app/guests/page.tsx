import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/access";
import { guestFields } from "@/lib/records";
import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { GuestManager } from "@/components/GuestManager";

export const metadata: Metadata = {
  title: "Guest Book",
  description: "Manage wedding guests, search by side or status, and add new guests.",
};

export default async function GuestsPage() {
  const user = await requireUser("/guests");
  const guests = await prisma.guest.findMany({
    where: { ownerId: user.id }, select: guestFields, orderBy: [{ createdAt: "desc" }, { id: "desc" }],
  });

  return (
    <main className="page-shell">
      <PageHeader
        eyebrow="THE PEOPLE WE LOVE"
        title="The guest book."
        description="Every seat holds a story. Keep your favourite people in the picture."
      />
      <GuestManager initialList={guests} />
    </main>
  );
}
