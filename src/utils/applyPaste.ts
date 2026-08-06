import type { OkrWorkspace, Task } from "@/types/okr";
import type { PasteParseResult } from "@/types/common";
import { findInitiativeByCode } from "./progress";
import { generateId } from "./id";

export interface ApplyPasteResult {
  taskGroups: number;
  taskCount: number;
}

/**
 * Applies parsed paste data onto a workspace (mutates a cloned copy).
 * Tasks with the same code+team are grouped and REPLACE (not appended to)
 * that initiative's task list for that sub-team.
 */
export function applyPasteToWorkspace(ws: OkrWorkspace, parsed: PasteParseResult): ApplyPasteResult {
  const groups: Record<string, PasteParseResult["tasks"]> = {};
  parsed.tasks.forEach((t) => {
    const key = `${t.code}|${t.team}`;
    (groups[key] = groups[key] || []).push(t);
  });

  let taskGroups = 0;
  let taskCount = 0;

  Object.keys(groups).forEach((key) => {
    const [code, team] = key.split("|");
    const initiative = findInitiativeByCode(ws, code);
    if (!initiative) return;
    const newTasks: Task[] = groups[key].map((t) => ({
      id: generateId("task"),
      status: t.status as Task["status"],
      text: t.text,
      detail: t.detail || undefined,
    }));
    initiative.tasks[team] = newTasks;
    taskGroups++;
    taskCount += newTasks.length;
  });

  return { taskGroups, taskCount };
}
