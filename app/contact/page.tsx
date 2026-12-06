import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact the Ever After wedding planning studio for destination enquiries.",
};

export default function ContactPage() {
  return (
    <main className="page-shell">
      <PageHeader
        eyebrow="REACH OUT TO US"
        title="Contact the atelier."
        description="Questions about Swiss venues, guest coordination or planning details? Drop us a note."
      />
      <ContactForm studioEmail="zubairtari237@gmail.com" />
    </main>
  );
}
