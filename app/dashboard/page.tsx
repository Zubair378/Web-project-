import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { StatCard } from "@/components/StatCard";
import { SectionCard } from "@/components/SectionCard";
import { ProgressBar } from "@/components/ProgressBar";
import { StatusBadge } from "@/components/StatusBadge";
import { guests, vendors, tasks, budgetItems } from "@/data/mock";

export const metadata: Metadata = {
  title: "The Plan",
  description: "Your wedding at a glance.",
};

export default function Dashboard() {
  const doneCount = tasks.filter((t) => t.done).length;
  const totalBudget = budgetItems.reduce((sum, item) => sum + item.amount, 0);
  const confirmedGuests = guests.filter((g) => g.status === "Confirmed").length;
  const pendingGuests = guests.filter((g) => g.status === "Pending").length;

  return (
    <main className="page-shell">
      <PageHeader
        eyebrow="THE WEDDING ATELIER / OVERVIEW"
        title="The grand plan."
        description="A little overview of the day we're dreaming into reality."
        action={
          <Link className="btn-gold" href="/checklist">
            Continue planning →
          </Link>
        }
      />

      <div className="stat-grid mb-7">
        <StatCard
          label="Guests"
          value={String(guests.length)}
          note={`${confirmedGuests} confirmed · ${pendingGuests} pending`}
        />
        <StatCard
          label="Vendors"
          value={String(vendors.length).padStart(2, "0")}
          note="In your dream team"
        />
        <StatCard
          label="Tasks complete"
          value={`${doneCount}/${tasks.length}`}
          note="The details are coming together"
        />
        <StatCard
          label="Planned budget"
          value={`${(totalBudget / 100000).toFixed(2)}L`}
          note="PKR · mock figures"
        />
      </div>

      <div className="two-col">
        <SectionCard
          title="The next little things"
          eyebrow="YOUR CHECKLIST"
          href="/checklist"
          linkLabel="VIEW ALL TASKS →"
        >
          <ProgressBar
            value={doneCount}
            max={tasks.length}
            label="Dashboard checklist progress"
          />
          <div className="mt-3">
            {tasks
              .filter((t) => !t.done)
              .slice(0, 4)
              .map((t) => (
                <div
                  key={t.id}
                  className="flex items-center justify-between gap-3 border-b border-[#eee8df] py-3 text-sm"
                >
                  <span>{t.title}</span>
                  <StatusBadge label={t.category} tone="neutral" />
                </div>
              ))}
          </div>
        </SectionCard>

        <SectionCard
          title="The people who make it"
          eyebrow="GUEST PREVIEW"
          href="/guests"
          linkLabel="OPEN GUEST BOOK →"
        >
          <p className="muted sans mb-4 text-sm">
            {confirmedGuests} confirmed · {pendingGuests} awaiting response
          </p>
          {guests.slice(0, 4).map((g) => (
            <div
              key={g.id}
              className="flex items-center justify-between gap-3 border-b border-[#eee8df] py-3 text-sm"
            >
              <Link
                href={`/guests/${g.id}`}
                className="underline decoration-[#65aaa0] underline-offset-4 hover:text-[#d47e6c]"
              >
                {g.name}
              </Link>
              <StatusBadge label={g.status} />
            </div>
          ))}
        </SectionCard>
      </div>
    </main>
  );
}
