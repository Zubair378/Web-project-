import { prisma } from "@/lib/prisma";
import { currentUser } from "@/lib/access";
import { venueFields } from "@/lib/records";
import type { Metadata } from "next";
import { VenueExplorer } from "@/components/VenueExplorer";

export const metadata: Metadata = {
  title: "Swiss Wedding Venues",
  description:
    "Explore real Swiss castle, lakeside, alpine and vineyard wedding venues and enquire directly with each location.",
};

export default async function VenuesPage() {
  const user = await currentUser();
  const [venues, shortlist] = await Promise.all([
    prisma.venue.findMany({ select: venueFields, orderBy: { id: "asc" } }),
    user ? prisma.user.findUnique({ where: { id: user.id }, select: { venueIds: true } }) : null,
  ]);

  return (
    <main className="venues-page">
      <section className="venues-page-hero">
        <p className="section-eyebrow">THE SWISS VENUE COLLECTION</p>
        <h1>
          Choose your
          <br />
          <em>kind of somewhere.</em>
        </h1>
        <p>
          Five distinctive places to start exploring. Filter by setting, shortlist your favourites and enquire directly with the venue.
        </p>
      </section>
      <section className="venues-directory">
        <VenueExplorer venues={venues} initialSavedIds={shortlist?.venueIds ?? []} signedIn={Boolean(user)} />
      </section>
    </main>
  );
}
