import { requireUser } from "@/lib/access";
import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { RSVPForm } from "@/components/RSVPForm";

export const metadata: Metadata = {
  title: "RSVP",
  description: "Respond to the wedding invitation.",
};

export default async function RSVPPage() {
  await requireUser("/rsvp");

  return (
    <main className="page-shell">
      <PageHeader
        eyebrow="YOU ARE PART OF OUR STORY"
        title="Save your seat."
        description="Record a response for a guest already in your guest book."
      />
      <RSVPForm />
    </main>
  );
}
