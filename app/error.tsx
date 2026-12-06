"use client";

export default function ApplicationError({ reset }: { reset: () => void }) {
  return (
    <main className="page-shell">
      <h1 className="display">This page could not load.</h1>
      <p className="mt-3">Try again in a moment.</p>
      <button type="button" className="btn-gold mt-5" onClick={reset}>Try again</button>
    </main>
  );
}
