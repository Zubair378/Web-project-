"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { guests as initialGuests, type Guest } from "@/data/mock";
import { StatusBadge } from "@/components/StatusBadge";
import { EmptyState } from "@/components/EmptyState";
import { StatCard } from "@/components/StatCard";

export interface GuestManagerProps {
  initialList?: Guest[];
}

type GuestSort = "default" | "name-asc" | "status";
const statusCycle: Guest["status"][] = ["Confirmed", "Pending", "Declined"];

export function GuestManager({ initialList = initialGuests }: GuestManagerProps) {
  const [items, setItems] = useState<Guest[]>(initialList);
  const [query, setQuery] = useState("");
  const [sideFilter, setSideFilter] = useState<string>("All");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [sortBy, setSortBy] = useState<GuestSort>("default");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [side, setSide] = useState<Guest["side"]>("Friends");
  const [table, setTable] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const staticIds = useMemo(() => new Set(initialList.map((g) => g.id)), [initialList]);

  const counts = useMemo(() => {
    const confirmed = items.filter((g) => g.status === "Confirmed").length;
    const pending = items.filter((g) => g.status === "Pending").length;
    const declined = items.filter((g) => g.status === "Declined").length;
    return { total: items.length, confirmed, pending, declined };
  }, [items]);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = items.filter((g) => {
      const matchesText = `${g.name} ${g.email} ${g.table}`.toLowerCase().includes(q);
      const matchesSide = sideFilter === "All" || g.side === sideFilter;
      const matchesStatus = statusFilter === "All" || g.status === statusFilter;
      return matchesText && matchesSide && matchesStatus;
    });

    if (sortBy === "name-asc") {
      return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sortBy === "status") {
      return [...filtered].sort((a, b) => a.status.localeCompare(b.status));
    }
    return filtered;
  }, [items, query, sideFilter, statusFilter, sortBy]);

  function handleCycleStatus(id: string) {
    setItems((prev) =>
      prev.map((guest) => {
        if (guest.id !== id) return guest;
        const nextIdx = (statusCycle.indexOf(guest.status) + 1) % statusCycle.length;
        return { ...guest, status: statusCycle[nextIdx] };
      }),
    );
  }

  function handleAddGuest(e: React.FormEvent) {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanTable = table.trim() || "TBD";

    if (cleanName.length < 2) {
      setSuccess("");
      setError("Please enter a guest name (at least 2 characters).");
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(cleanEmail)) {
      setSuccess("");
      setError("Please enter a valid email address (for example, name@example.com).");
      return;
    }

    const newGuest: Guest = {
      id: `g-${Date.now()}`,
      name: cleanName,
      email: cleanEmail,
      side,
      status: "Pending",
      table: cleanTable,
    };

    setItems((prev) => [newGuest, ...prev]);
    setName("");
    setEmail("");
    setSide("Friends");
    setTable("");
    setError("");
    setSuccess(`${cleanName} was added to your celebration list.`);
  }

  return (
    <div className="space-y-6">
      <div className="stat-grid">
        <StatCard label="Total guests" value={String(counts.total)} note="In your celebration list" />
        <StatCard label="Confirmed" value={String(counts.confirmed)} note="Ready for the day" />
        <StatCard label="Pending" value={String(counts.pending)} note="Awaiting response" />
        <StatCard label="Declined" value={String(counts.declined)} note="Unable to attend" />
      </div>

      <div className="two-col">
        <div className="panel">
          <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <input
              className="field"
              aria-label="Search guests"
              placeholder="Search name, email or table..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <select
              className="field"
              aria-label="Filter by side"
              value={sideFilter}
              onChange={(e) => setSideFilter(e.target.value)}
            >
              <option value="All">All sides</option>
              <option value="Family">Family</option>
              <option value="Friends">Friends</option>
              <option value="Work">Work</option>
            </select>
            <select
              className="field"
              aria-label="Filter by RSVP status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All statuses</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Pending">Pending</option>
              <option value="Declined">Declined</option>
            </select>
            <select
              className="field"
              aria-label="Sort guests"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as GuestSort)}
            >
              <option value="default">Sort: Default</option>
              <option value="name-asc">Sort: Name (A–Z)</option>
              <option value="status">Sort: RSVP status</option>
            </select>
          </div>

          {shown.length > 0 ? (
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Guest</th>
                    <th>Side</th>
                    <th>RSVP (click to toggle)</th>
                    <th>Table</th>
                  </tr>
                </thead>
                <tbody>
                  {shown.map((g) => (
                    <tr key={g.id}>
                      <td>
                        {staticIds.has(g.id) ? (
                          <Link
                            href={`/guests/${g.id}`}
                            className="font-semibold text-[#173943] underline decoration-[#65aaa0] underline-offset-4 hover:text-[#d47e6c]"
                          >
                            {g.name}
                          </Link>
                        ) : (
                          <span className="font-semibold text-[#173943]">
                            {g.name}{" "}
                            <span className="ml-1 font-normal text-[10px] uppercase tracking-wider text-[#6f9991]">
                              (Added)
                            </span>
                          </span>
                        )}
                        <div className="muted mt-0.5 text-xs">{g.email}</div>
                      </td>
                      <td>{g.side}</td>
                      <td>
                        <button
                          type="button"
                          onClick={() => handleCycleStatus(g.id)}
                          title="Click to cycle RSVP status"
                          className="cursor-pointer bg-transparent p-0 text-left"
                        >
                          <StatusBadge label={g.status} />
                        </button>
                      </td>
                      <td>{g.table}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <EmptyState
              title="No guests match your filters."
              description="Try adjusting your search query, side, or RSVP status filter."
              action={
                <button
                  type="button"
                  className="btn-gold"
                  onClick={() => {
                    setQuery("");
                    setSideFilter("All");
                    setStatusFilter("All");
                    setSortBy("default");
                  }}
                >
                  Clear filters
                </button>
              }
            />
          )}

          <p className="muted sans mt-4 text-[11px]">
            Showing {shown.length} of {items.length} guests · Click any guest name for their full profile or click an RSVP badge to update status in preview state
          </p>
        </div>

        <form className="panel h-fit" onSubmit={handleAddGuest} noValidate>
          <div className="eyebrow">GUEST BOOK</div>
          <h2 className="mt-2 font-serif text-[28px] font-normal text-[#173943]">
            Add someone special
          </h2>

          <label className="field-label" htmlFor="guest-name">
            Guest name
          </label>
          <input
            id="guest-name"
            className="field"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
          />

          <label className="field-label" htmlFor="guest-email">
            Email address
          </label>
          <input
            id="guest-email"
            className="field"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@email.com"
          />

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="field-label" htmlFor="guest-side">
                Side
              </label>
              <select
                id="guest-side"
                className="field"
                value={side}
                onChange={(e) => setSide(e.target.value as Guest["side"])}
              >
                <option value="Family">Family</option>
                <option value="Friends">Friends</option>
                <option value="Work">Work</option>
              </select>
            </div>
            <div>
              <label className="field-label" htmlFor="guest-table">
                Table (optional)
              </label>
              <input
                id="guest-table"
                className="field"
                value={table}
                onChange={(e) => setTable(e.target.value)}
                placeholder="e.g. Rose 04"
              />
            </div>
          </div>

          <button type="submit" className="btn-gold mt-6 w-full">
            Add to guest list
          </button>

          {error ? (
            <p role="alert" className="sans mt-3 text-xs text-[#a43b2f]">
              {error}
            </p>
          ) : null}
          {success ? (
            <p role="status" className="sans mt-3 text-xs text-[#2b6346]">
              {success}
            </p>
          ) : null}
        </form>
      </div>
    </div>
  );
}
