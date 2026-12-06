import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { VendorCard } from "@/components/VendorCard";
import { vendors } from "@/data/mock";

export const metadata: Metadata = {
  title: "Wedding Vendors",
  description: "Browse the creative partners for your wedding celebration.",
};

export default function VendorsPage() {
  return (
    <main className="page-shell">
      <PageHeader
        eyebrow="THE CREATIVE TEAM"
        title="Meet the makers."
        description="A considered directory of the people and services behind the day."
        action={
          <Link className="btn-gold" href="/venues">
            Explore venues <ArrowUpRight size={15} />
          </Link>
        }
      />
      <div className="three-col">
        {vendors.map((vendor) => (
          <VendorCard key={vendor.id} vendor={vendor} />
        ))}
      </div>
    </main>
  );
}
