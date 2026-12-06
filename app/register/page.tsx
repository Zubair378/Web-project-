import Link from "next/link";
import { AccountForm } from "@/components/AccountForm";
import { PageHeader } from "@/components/PageHeader";
import { safeCallback } from "@/lib/validation";

export default async function AccountPage({ searchParams }: {
  searchParams: Promise<{ callbackUrl?: string; registered?: string }>;
}) {
  const query = await searchParams;
  const callbackUrl = safeCallback(query.callbackUrl);

  return (
    <main className="page-shell max-w-xl">
      <PageHeader eyebrow="THE WEDDING ATELIER" title="Start your plan." />
      
      <AccountForm mode="register" callbackUrl={callbackUrl} />
      <p className="mt-5">Have an account? <Link className="underline" href={{
        pathname: "/login", query: { callbackUrl },
      }}>Sign in</Link></p>
    </main>
  );
}
