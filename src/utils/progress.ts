/**
 * Progress is ALWAYS derived — never stored as a manual field.
 * Initiative.progress = doneTasks / totalTasks * 100 (0 tasks => 0%)
 * KR.progress          = average(Initiative.progress)
 * Objective.progress   = average(KR.progress)
 */
import type { Initiative, KeyResult, Objective, OkrWorkspace, OkrSummary, Task } from "@/types/okr";

function allTasksOf(initiative: Initiative): Task[] {
  return Object.values(initiative.tasks).flat();
}

export function initiativeProgress(initiative: Initiative): number {
  const tasks = allTasksOf(initiative);
  if (tasks.length === 0) return 0;
  const done = tasks.filter((t) => t.status === "Done").length;
  return Math.round((done / tasks.length) * 100);
}

export function krProgress(kr: KeyResult): number {
  if (kr.initiatives.length === 0) return 0;
  const sum = kr.initiatives.reduce((acc, it) => acc + initiativeProgress(it), 0);
  return Math.round(sum / kr.initiatives.length);
}

export function objectiveProgress(objective: Objective): number {
  if (objective.krs.length === 0) return 0;
  const sum = objective.krs.reduce((acc, kr) => acc + krProgress(kr), 0);
  return Math.round(sum / objective.krs.length);
}

export function workspaceSummary(ws: OkrWorkspace): OkrSummary {
  let doneCount = 0, onProgressCount = 0, holdCount = 0, totalInitiatives = 0, totalKrs = 0;
  ws.objectives.forEach((o) => {
    totalKrs += o.krs.length;
    o.krs.forEach((kr) => {
      totalInitiatives += kr.initiatives.length;
      kr.initiatives.forEach((it) => {
        allTasksOf(it).forEach((t) => {
          if (t.status === "Done") doneCount++;
          else if (t.status === "On Progress") onProgressCount++;
          else holdCount++;
        });
      });
    });
  });
  return {
    doneCount,
    onProgressCount,
    holdCount,
    totalTasks: doneCount + onProgressCount + holdCount,
    totalInitiatives,
    totalKrs,
    totalObjectives: ws.objectives.length,
  };
}

export function goalProgress(items: { done: boolean }[]): number {
  if (items.length === 0) return 0;
  const done = items.filter((i) => i.done).length;
  return Math.round((done / items.length) * 100);
}

export function metricTargetProgress(m: { baseline: number; target: number; current: number }): number {
  const range = m.target - m.baseline;
  if (range === 0) return 0;
  return Math.round(Math.max(0, Math.min(1, (m.current - m.baseline) / range)) * 100);
}

export function formatMetricValue(m: { current: number; target: number; unit?: string; format?: "percent" | "number" | "fraction" }): string {
  const fmt = m.format || "percent";
  if (fmt === "fraction") return `${m.current}/${m.target}`;
  if (fmt === "number") return `${m.current.toLocaleString("id-ID")}${m.unit ? ` ${m.unit}` : ""}`;
  return `${m.current}${m.unit || "%"}`;
}

export function findInitiativeByCode(ws: OkrWorkspace, code: string): Initiative | undefined {
  for (const o of ws.objectives) {
    for (const kr of o.krs) {
      const found = kr.initiatives.find((it) => it.code === code);
      if (found) return found;
    }
  }
  return undefined;
}
