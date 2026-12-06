import { prisma } from "@/lib/prisma";
import { connection } from "next/server";
import { venueFields } from "@/lib/records";
import type { Metadata } from "next";
import DestinationHome from "@/components/DestinationHome";

export const metadata: Metadata = {
  title: { absolute: "Ever After | Swiss Destination Weddings" },
  description:
    "Explore beautiful Swiss wedding venues, alpine scenery, lakeside castles and destination wedding inspiration.",
};

export default async function Home() {
  await connection();
  const featuredVenues = await prisma.venue.findMany({
    select: venueFields, orderBy: { id: "asc" }, take: 3,
  });
  return <DestinationHome featuredVenues={featuredVenues} />;
}
