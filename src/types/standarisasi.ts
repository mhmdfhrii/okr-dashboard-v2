export type StdStatus = "Done" | "On Track" | "At Risk";

export const STD_STATUSES: StdStatus[] = ["Done", "On Track", "At Risk"];

export interface MetricPoint {
  label: string; // e.g. week or month label
  value: number;
}

export interface Metric {
  id: string;
  name: string;
  category?: string; // groups metrics into sections in the print report, e.g. "AIX (Data & Design)", "Data", "Design"
  format?: "percent" | "number" | "fraction"; // display format for the current value
  baseline: number;
  target: number;
  current: number;
  unit?: string;
  history: MetricPoint[];
}

export interface ActivityLogEntry {
  id: string;
  date: string; // ISO date
  metric: string;
  activity: string;
  pillar: string;
  pic: string;
  status: StdStatus;
  impact?: string;
}

export interface UltimateGoalItem {
  id: string;
  text: string;
  done: boolean;
}

export interface UltimateGoal {
  id: string;
  title: string;
  items: UltimateGoalItem[];
}

export interface StandarisasiWorkspace {
  meta: {
    chapter: string;
    period: { quarter: "Q1" | "Q2" | "Q3" | "Q4"; year: number };
  };
  metrics: Metric[];
  activityLog: ActivityLogEntry[];
  ultimateGoals: UltimateGoal[];
}
