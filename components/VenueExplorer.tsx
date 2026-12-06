"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { saveVenue } from "@/app/actions/planning";
import { ArrowUpDown, Bookmark, Search, SlidersHorizontal } from "lucide-react";
import type { WeddingVenue } from "@/data/venues";
import { VenueCard } from "@/components/VenueCard";
import { EmptyState } from "@/components/EmptyState";

export interface VenueExplorerProps {
  venues: WeddingVenue[];
  initialSavedIds: string[];
  signedIn: boolean;
}

const categories = ["All places", "Castle", "Lakeside", "Alpine", "Vineyard"] as const;
type SortMode = "featured" | "name-asc" | "region-asc";

export function VenueExplorer({ venues, initialSavedIds, signedIn }: VenueExplorerProps) {
  const [category, setCategory] = useState<(typeof categories)[number]>("All places");
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("All regions");
  const [sortBy, setSortBy] = useState<SortMode>("featured");
  const [savedIds, setSavedIds] = useState(initialSavedIds);
  const [saveError, setSaveError] = useState("");
  const router = useRouter();
  const [savedOnly, setSavedOnly] = useState(false);

  async function toggleSave(id: string) {
    if (!signedIn) {
      router.push("/login?callbackUrl=%2Fvenues");
      return;
    }

    const result = await saveVenue(id, !savedIds.includes(id));
    if ("error" in result) {
      setSaveError(result.error);
      return;
    }
    setSaveError("");
    setSavedIds(result.data.venueIds);
  }

  function resetFilters() {
    setCategory("All places");
    setQuery("");
    setRegion("All regions");
    setSortBy("featured");
    setSavedOnly(false);
  }

  const shown = useMemo(() => {
    const filtered = venues.filter((venue) => {
      const matchesCategory = category === "All places" || venue.category === category;
      const matchesRegion = region === "All regions" || venue.region === region;
      const matchesSaved = !savedOnly || savedIds.includes(venue.id);
      const haystack = `${venue.name} ${venue.location} ${venue.region} ${venue.description}`.toLowerCase();
      return matchesCategory && matchesRegion && matchesSaved && haystack.includes(query.trim().toLowerCase());
    });

    if (sortBy === "name-asc") {
      return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sortBy === "region-asc") {
      return [...filtered].sort((a, b) => a.region.localeCompare(b.region));
    }
    return filtered;
  }, [venues, category, region, query, sortBy, savedOnly, savedIds]);

  return (
    <div className="venue-explorer">
      {saveError && <p role="alert" className="text-red-800">{saveError}</p>}
      <div className="venue-controls flex-wrap">
        <div className="venue-search">
          <Search size={17} />
          <input
            aria-label="Search venues"
            placeholder="Search a place, lake or region..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>

        <div className="flex flex-wrap gap-3">
          <label className="region-filter">
            <SlidersHorizontal size={15} />
            <select
              value={region}
              onChange={(event) => setRegion(event.target.value)}
              aria-label="Filter by region"
            >
              <option>All regions</option>
              <option>Bernese Oberland</option>
              <option>Central Switzerland</option>
            </select>
          </label>

          <label className="region-filter">
            <ArrowUpDown size={15} />
            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value as SortMode)}
              aria-label="Sort venues"
            >
              <option value="featured">Sort: Featured</option>
              <option value="name-asc">Sort: Name (A-Z)</option>
              <option value="region-asc">Sort: Region (A-Z)</option>
            </select>
          </label>
        </div>
      </div>

      <div className="venue-filter-row items-center justify-between" aria-label="Filter venue category">
        <div className="flex flex-wrap gap-2">
          {categories.map((item) => (
            <button
              type="button"
              key={item}
              className={category === item ? "filter-chip active" : "filter-chip"}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setSavedOnly((prev) => !prev)}
          className={`filter-chip inline-flex items-center gap-1.5 ${savedOnly ? "active" : ""}`}
        >
          <Bookmark size={12} className={savedOnly ? "fill-current" : ""} />
          Saved venues ({savedIds.length})
        </button>
      </div>

      <div className="venue-results-line">
        <span>{shown.length} DESTINATIONS</span>
        <span>SWITZERLAND · CURATED VENUE GUIDE</span>
      </div>

      {shown.length > 0 ? (
        <div className="venue-grid">
          {shown.map((venue, index) => (
            <VenueCard
              key={venue.id}
              venue={venue}
              index={index}
              isSaved={savedIds.includes(venue.id)}
              onToggleSave={toggleSave}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No destinations match those filters."
          description="Try clearing a search term, choosing another region, or viewing all shortlisted venues."
          action={
            <button type="button" onClick={resetFilters} className="btn-gold">
              Reset filters
            </button>
          }
        />
      )}

      <p className="venue-disclaimer">
        Enquiry links open the venue&apos;s official information or wedding page. Availability, packages and final bookings are confirmed directly with each venue.
      </p>
    </div>
  );
}
