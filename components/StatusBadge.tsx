export type BadgeTone = "sage" | "gold" | "rose" | "neutral";

export interface StatusBadgeProps {
  label: string;
  tone?: BadgeTone;
}

const toneClasses: Record<BadgeTone, string> = {
  sage: "bg-[#dff0e5] text-[#285a48] border-[#bedcc9]",
  gold: "bg-[#f5ebd6] text-[#7a5a24] border-[#e6d1a3]",
  rose: "bg-[#f6e3df] text-[#8f4438] border-[#e7c1ba]",
  neutral: "bg-[#e7efea] text-[#3f6460] border-[#cfe0d8]",
};

function inferTone(label: string): BadgeTone {
  const normalized = label.toLowerCase();
  if (normalized === "confirmed" || normalized === "booked" || normalized === "done") {
    return "sage";
  }
  if (normalized === "pending" || normalized === "shortlisted") {
    return "gold";
  }
  if (normalized === "declined" || normalized === "over budget") {
    return "rose";
  }
  return "neutral";
}

export function StatusBadge({ label, tone }: StatusBadgeProps) {
  const resolvedTone = tone ?? inferTone(label);
  return (
    <span
      className={`inline-flex items-center border px-2.5 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.09em] ${toneClasses[resolvedTone]}`}
    >
      {label}
    </span>
  );
}
