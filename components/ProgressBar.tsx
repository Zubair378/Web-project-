export interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  tone?: "sage" | "rose";
}

export function ProgressBar({
  value,
  max = 100,
  label,
  tone = "sage",
}: ProgressBarProps) {
  const safeMax = max > 0 ? max : 100;
  const pct = Math.min(100, Math.max(0, (value / safeMax) * 100));
  const barColor = tone === "rose" ? "bg-[#d47e6c]" : "bg-[#65aaa0]";

  return (
    <div
      className="h-2 w-full overflow-hidden bg-[#e5ece7]"
      role="progressbar"
      aria-valuenow={Math.round(pct)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label ?? "Progress"}
    >
      <div
        className={`h-full transition-all duration-300 ${barColor}`}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
