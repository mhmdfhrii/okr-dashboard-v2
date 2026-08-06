import type { OkrWorkspace } from "@/types/okr";
import type { StandarisasiWorkspace } from "@/types/standarisasi";
import type { Quarter } from "@/types/common";
import { defaultOkrMeta } from "@/constants";
import { normalizeOkrWorkspace, normalizeStdWorkspace } from "./normalize";

export const okrKeyFor = (year: number, quarter: Quarter) => `okr-${year}-${quarter}`;
export const stdKeyFor = (year: number, quarter: Quarter) => `std-${year}-${quarter}`;

function emptyOkrWorkspace(year: number, quarter: Quarter): OkrWorkspace {
  return { meta: defaultOkrMeta(quarter, year), objectives: [] };
}

function emptyStdWorkspace(year: number, quarter: Quarter): StandarisasiWorkspace {
  return {
    meta: { chapter: "Chapter AI & Experience", period: { quarter, year } },
    metrics: [],
    activityLog: [],
    ultimateGoals: [],
  };
}

export function loadOkrWorkspace(year: number, quarter: Quarter): OkrWorkspace {
  const raw = localStorage.getItem(okrKeyFor(year, quarter));
  if (raw) {
    try {
      return normalizeOkrWorkspace(JSON.parse(raw), year, quarter);
    } catch {
      /* fall through to empty */
    }
  }
  return emptyOkrWorkspace(year, quarter);
}

export function saveOkrWorkspace(year: number, quarter: Quarter, ws: OkrWorkspace) {
  localStorage.setItem(okrKeyFor(year, quarter), JSON.stringify(ws));
}

export function loadStdWorkspace(year: number, quarter: Quarter): StandarisasiWorkspace {
  const raw = localStorage.getItem(stdKeyFor(year, quarter));
  if (raw) {
    try {
      return normalizeStdWorkspace(JSON.parse(raw), year, quarter);
    } catch {
      /* fall through to empty */
    }
  }
  return emptyStdWorkspace(year, quarter);
}

export function saveStdWorkspace(year: number, quarter: Quarter, ws: StandarisasiWorkspace) {
  localStorage.setItem(stdKeyFor(year, quarter), JSON.stringify(ws));
}

export function listAllOkrWorkspaceKeys(): string[] {
  const keys: string[] = [];
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k && k.startsWith("okr-")) keys.push(k);
  }
  return keys;
}
