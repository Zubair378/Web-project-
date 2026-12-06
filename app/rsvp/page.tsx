import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { RSVPForm } from "@/components/RSVPForm";

export const metadata: Metadata = {
  title: "RSVP",
  description: "Respond to the wedding invitation.",
};

export default function RSVPPage() {
  return (
    <main className="page-shell">
      <PageHeader
        eyebrow="YOU ARE PART OF OUR STORY"
        title="Save your seat."
        description="A little note to let us know you'll be there."
      />
      <RSVPForm />
    </main>
  );
}
