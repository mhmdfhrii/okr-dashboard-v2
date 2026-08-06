export type Quarter = "Q1" | "Q2" | "Q3" | "Q4";

export const QUARTERS: Quarter[] = ["Q1", "Q2", "Q3", "Q4"];

export interface PasteParseResultTask {
  code: string;
  team: string;
  status: string;
  text: string;
  detail?: string;
}

export interface PasteParseResult {
  tasks: PasteParseResultTask[];
  pcts: { code: string; pct: number }[];
}
