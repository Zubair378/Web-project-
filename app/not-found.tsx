import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you requested could not be found.",
};

export default function NotFound() {
  return (
    <main className="page-shell flex flex-col items-center justify-center text-center">
      <div className="eyebrow">404 · WRONG TURN</div>
      <h1 className="display my-6 text-6xl sm:text-7xl">
        This place
        <br />
        <em>isn&apos;t on the map.</em>
      </h1>
      <p className="muted sans mb-8 max-w-md text-sm">
        The page may have moved, or the address may be incorrect.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-gold">
          Back to the homepage
        </Link>
        <Link href="/guests" className="btn-outline">
          Open guest book
        </Link>
      </div>
    </main>
  );
}
