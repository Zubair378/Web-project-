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
      <PageHeader eyebrow="THE WEDDING ATELIER" title="Welcome back." />
      {query.registered === "1" && <p role="status" className="mb-3">Your account is ready. Sign in to continue.</p>}
      <AccountForm mode="login" callbackUrl={callbackUrl} />
      <p className="mt-5">New here? <Link className="underline" href={{
        pathname: "/register", query: { callbackUrl },
      }}>Create an account</Link></p>
    </main>
  );
}
