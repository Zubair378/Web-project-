import type { Metadata } from "next";
import { VenueExplorer } from "@/components/VenueExplorer";

export const metadata: Metadata = {
  title: "Swiss Wedding Venues",
  description:
    "Explore real Swiss castle, lakeside, alpine and vineyard wedding venues and enquire directly with each location.",
};

export default function VenuesPage() {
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
        <VenueExplorer />
      </section>
    </main>
  );
}
