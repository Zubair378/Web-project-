import { ProgressBar } from "@/components/ProgressBar";

export default function Loading() {
  return (
    <main className="page-shell">
      <div className="eyebrow">PREPARING THE GUEST BOOK</div>
      <h1 className="display my-5 text-5xl">A moment, please...</h1>
      <div className="max-w-md">
        <ProgressBar value={45} max={100} label="Loading guest book" />
      </div>
    </main>
  );
}
