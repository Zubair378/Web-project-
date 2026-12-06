import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { StatCard } from "@/components/StatCard";
import { SectionCard } from "@/components/SectionCard";
import { ProgressBar } from "@/components/ProgressBar";
import { StatusBadge } from "@/components/StatusBadge";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/access";
import { logout } from "@/app/actions/account";

export const metadata: Metadata = {
  title: "The Plan",
  description: "Your wedding at a glance.",
};

export default async function Dashboard({ searchParams }: { searchParams: Promise<{ denied?: string }> }) {
  const user = await requireUser();
  const query = await searchParams;
  const where = { ownerId: user.id };
  const [guests, vendorCount, tasks, budgetItems] = await Promise.all([
    prisma.guest.findMany({ where, select: { id: true, name: true, status: true }, orderBy: { id: "desc" } }),
    prisma.vendor.count(),
    prisma.task.findMany({ where, select: { id: true, title: true, category: true, done: true } }),
    prisma.budgetItem.findMany({ where, select: { amount: true } }),
  ]);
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

      {query.denied === "1" && <p role="alert" className="mb-4 text-red-800">Administrator access is required.</p>}
      <div className="mb-5 flex flex-wrap items-center gap-5">
        <span>Signed in as {user.name}</span>
        {user.role === "ADMIN" && <Link href="/admin" className="underline">Admin dashboard</Link>}
        <form action={logout}><button className="underline">Sign out</button></form>
      </div>
      <div className="stat-grid mb-7">
        <StatCard
          label="Guests"
          value={String(guests.length)}
          note={`${confirmedGuests} confirmed · ${pendingGuests} pending`}
        />
        <StatCard
          label="Vendors"
          value={String(vendorCount).padStart(2, "0")}
          note="In the vendor directory"
        />
        <StatCard
          label="Tasks complete"
          value={`${doneCount}/${tasks.length}`}
          note="The details are coming together"
        />
        <StatCard
          label="Planned budget"
          value={`${(totalBudget / 100000).toFixed(2)}L`}
          note="PKR"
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
