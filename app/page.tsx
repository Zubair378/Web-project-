import type { Metadata } from "next";
import DestinationHome from "@/components/DestinationHome";

export const metadata: Metadata = {
  title: { absolute: "Ever After | Swiss Destination Weddings" },
  description:
    "Explore beautiful Swiss wedding venues, alpine scenery, lakeside castles and destination wedding inspiration.",
};

export default function Home() {
  return <DestinationHome />;
}
