import Image from "next/image";
import { ArrowUpRight, Bookmark, MapPin } from "lucide-react";
import type { WeddingVenue } from "@/data/venues";

export interface VenueCardProps {
  venue: WeddingVenue;
  index: number;
  isSaved?: boolean;
  onToggleSave?: (id: string) => void;
}

export function VenueCard({
  venue,
  index,
  isSaved = false,
  onToggleSave,
}: VenueCardProps) {
  return (
    <article className="venue-card flex flex-col">
      <div className="venue-image-wrap">
        <Image
          src={venue.image}
          alt={venue.imageAlt}
          fill
          unoptimized
          sizes="(max-width: 760px) 100vw, 33vw"
        />
        <span className="venue-category">{venue.category}</span>
        <span className="venue-index">0{index + 1}</span>
        {onToggleSave ? (
          <button
            type="button"
            onClick={() => onToggleSave(venue.id)}
            aria-label={isSaved ? `Remove ${venue.name} from shortlist` : `Shortlist ${venue.name}`}
            aria-pressed={isSaved}
            className={`absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 px-2.5 py-1.5 font-sans text-[10px] uppercase tracking-[0.1em] transition ${
              isSaved
                ? "bg-[#173943] text-white"
                : "bg-[#f8faf2eb] text-[#173943] hover:bg-white"
            }`}
          >
            <Bookmark size={12} className={isSaved ? "fill-current" : ""} />
            {isSaved ? "Saved" : "Save"}
          </button>
        ) : null}
      </div>

      <div className="venue-card-body flex flex-1 flex-col justify-between">
        <div>
          <p className="venue-location">
            <MapPin size={13} />
            {venue.location} · {venue.region}
          </p>
          <h2>{venue.name}</h2>
          <p className="venue-description">{venue.description}</p>
          <div className="venue-detail">{venue.detail}</div>
        </div>
        <a
          className="venue-enquire"
          href={venue.enquiryUrl}
          target="_blank"
          rel="noreferrer"
        >
          Venue details &amp; enquiry <ArrowUpRight size={16} />
        </a>
      </div>
    </article>
  );
}
