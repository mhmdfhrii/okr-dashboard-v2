import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  label: string;
  value: string | number;
  icon: LucideIcon;
  tone?: "default" | "done" | "progress" | "hold";
}

const TONE_MAP: Record<string, { bg: string; fg: string }> = {
  default: { bg: "var(--color-accent-soft)", fg: "var(--color-accent)" },
  done: { bg: "var(--color-done-soft)", fg: "var(--color-done)" },
  progress: { bg: "var(--color-progress-soft)", fg: "var(--color-progress)" },
  hold: { bg: "var(--color-hold-soft)", fg: "var(--color-hold)" },
};

export function SummaryCard({ label, value, icon: Icon, tone = "default" }: Props) {
  const c = TONE_MAP[tone];
  return (
    <div className={cn("rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-soft)]")}>
      <div className="flex items-center justify-between">
        <span className="text-[12px] font-medium text-[var(--color-text-muted)]">{label}</span>
        <div className="flex h-7 w-7 items-center justify-center rounded-[var(--radius-sm)]" style={{ backgroundColor: c.bg, color: c.fg }}>
          <Icon className="h-3.5 w-3.5" />
        </div>
      </div>
      <p className="mt-2 text-[24px] font-semibold tabular-nums text-[var(--color-text)]">{value}</p>
    </div>
  );
}
