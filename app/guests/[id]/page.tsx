import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { GuestDetailsForm } from "@/components/GuestDetailsForm";
import { requireUser } from "@/lib/access";
import { prisma } from "@/lib/prisma";
import { guestFields } from "@/lib/records";
import { objectId } from "@/lib/validation";

export default async function GuestPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await requireUser("/guests/" + encodeURIComponent(id));
  if (!objectId.safeParse(id).success) notFound();

  const guest = await prisma.guest.findUnique({
    where: { id, ownerId: user.id },
    select: guestFields,
  });
  if (!guest) notFound();

  return (
    <main className="page-shell">
      <PageHeader eyebrow="THE GUEST BOOK" title={guest.name}
        description={guest.status + " · Table " + guest.table}
        action={<Link href="/guests" className="btn-gold">Back to guests</Link>} />
      <div className="two-col">
        <GuestDetailsForm guest={guest} />
        <section className="panel">
          <h2 className="display text-2xl">RSVP details</h2>
          <p className="mt-3">Party size: {guest.partySize}</p>
          <p className="mt-2">{guest.notes || "No RSVP note has been added."}</p>
        </section>
      </div>
    </main>
  );
}
