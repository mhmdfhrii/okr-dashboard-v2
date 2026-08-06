import type { OkrMeta } from "@/types/okr";

export const APP_NAME = "AIX Chapter Dashboard";

export const DEFAULT_CHAPTER = "Chapter AI & Experience";

export const DEFAULT_SUBTEAMS = [
  { id: "data", label: "Data" },
  { id: "design", label: "Design" },
];

export const CURRENT_YEAR_FALLBACK = new Date().getFullYear();

export function defaultOkrMeta(quarter: OkrMeta["period"]["quarter"], year: number): OkrMeta {
  return {
    chapter: DEFAULT_CHAPTER,
    period: { quarter, year, weekLabel: "" },
    subteams: DEFAULT_SUBTEAMS,
    statusOptions: ["Done", "On Progress", "Hold"],
  };
}

export const STATUS_COLOR: Record<string, { bg: string; fg: string }> = {
  "Done": { bg: "var(--color-done-soft)", fg: "var(--color-done)" },
  "On Progress": { bg: "var(--color-progress-soft)", fg: "var(--color-progress)" },
  "Hold": { bg: "var(--color-hold-soft)", fg: "var(--color-hold)" },
  "On Track": { bg: "var(--color-progress-soft)", fg: "var(--color-progress)" },
  "At Risk": { bg: "#FCE9E9", fg: "#B4232A" },
};

export const NEXT_STATUS_ON_CYCLE: Record<string, string> = {
  "Done": "On Progress",
  "On Progress": "Hold",
  "Hold": "Done",
};
