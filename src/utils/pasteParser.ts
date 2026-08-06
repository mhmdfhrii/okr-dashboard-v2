/**
 * Paste-from-Sheet parser — replicated exactly from the legacy dashboard.
 * Detects two row shapes from tab-separated clipboard text:
 *  1. Task rows:  code + team + status (+ text, + optional detail)
 *  2. Legacy pct rows: code + a 0-100 number (kept for backward compat when
 *     pasting old sheets; progress itself is now always derived from tasks).
 */
import type { PasteParseResult, PasteParseResultTask } from "@/types/common";
import type { TaskStatus } from "@/types/okr";

const CODE_RE = /^[12]\.\d+$/;
const TEAM_RE = /^(data|design)$/i;
const STAT_RE = /^(done|on\s*progress|hold)$/i;
const KR_RE = /^KR\s*[12]$/i;
const NUM_RE = /^\d{1,3}$/;

export function normStatus(s: string): TaskStatus {
  if (/done/i.test(s)) return "Done";
  if (/hold/i.test(s)) return "Hold";
  return "On Progress";
}

export function parsePaste(text: string): PasteParseResult {
  const rows = (text || "")
    .replace(/\r/g, "")
    .split("\n")
    .map((l) => l.split("\t").map((c) => c.trim()))
    .filter((r) => r.some((c) => c !== ""));

  const tasks: PasteParseResultTask[] = [];
  const pcts: { code: string; pct: number }[] = [];
  const seenPct = new Set<string>();

  rows.forEach((cells) => {
    const joined = cells.join(" ").toLowerCase();
    const looksHeader =
      /\b(sub-?tim|persen|kode|initiative|task|detail)\b/.test(joined) &&
      !cells.some((c) => STAT_RE.test(c) || TEAM_RE.test(c));
    if (looksHeader) return;

    const code = cells.find((c) => CODE_RE.test(c));
    const team = (cells.find((c) => TEAM_RE.test(c)) || "").toLowerCase();
    const status = cells.find((c) => STAT_RE.test(c));

    if (code && team && status) {
      const rest = cells.filter(
        (c) =>
          c &&
          !CODE_RE.test(c) &&
          !TEAM_RE.test(c) &&
          !STAT_RE.test(c) &&
          !KR_RE.test(c) &&
          !(NUM_RE.test(c) && +c <= 100)
      );
      if (rest[0]) {
        tasks.push({ code, team, status: normStatus(status), text: rest[0], detail: rest[1] || "" });
      }
    } else if (code && !team && !status) {
      const num = cells.find((c) => NUM_RE.test(c) && +c <= 100 && !CODE_RE.test(c));
      if (num !== undefined && !seenPct.has(code)) {
        seenPct.add(code);
        pcts.push({ code, pct: Math.max(0, Math.min(100, +num)) });
      }
    }
  });

  return { tasks, pcts };
}

export const PASTE_HINT_OKR =
  'Di Google Sheets / Excel, blok tabel Task (kolom lengkap, boleh dengan header), copy (Cmd/Ctrl+C), lalu paste di bawah. Deteksi otomatis. Task menggantikan isi Initiative + Sub-tim yang sama.';

export const PASTE_HINT_STD =
  'Di Google Sheets / Excel, blok tabel METRICS_LOG (Metric ID + Value) atau ACTIVITY_LOG (kolom lengkap), copy (Cmd/Ctrl+C), lalu paste di bawah.';
