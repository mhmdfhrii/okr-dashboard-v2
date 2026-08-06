import { create } from "zustand";
import type { OkrWorkspace, Objective, KeyResult, Initiative, Task, TaskStatus } from "@/types/okr";
import type { Quarter, PasteParseResult } from "@/types/common";
import { loadOkrWorkspace, saveOkrWorkspace } from "@/utils/storage";
import { generateId } from "@/utils/id";
import { applyPasteToWorkspace } from "@/utils/applyPaste";
import { normalizeOkrWorkspace } from "@/utils/normalize";

const clone = <T>(o: T): T => JSON.parse(JSON.stringify(o));

interface OkrState {
  year: number;
  quarter: Quarter;
  workspace: OkrWorkspace;

  loadWorkspace: (year: number, quarter: Quarter) => void;

  addObjective: (title: string) => void;
  updateObjective: (id: string, title: string) => void;
  deleteObjective: (id: string) => void;

  addKr: (objectiveId: string, title: string) => void;
  updateKr: (objectiveId: string, krId: string, title: string) => void;
  deleteKr: (objectiveId: string, krId: string) => void;

  addInitiative: (objectiveId: string, krId: string, title: string) => void;
  updateInitiative: (objectiveId: string, krId: string, initiativeId: string, title: string) => void;
  deleteInitiative: (objectiveId: string, krId: string, initiativeId: string) => void;

  addTask: (initiativeId: string, team: string, task: Omit<Task, "id">) => void;
  updateTask: (initiativeId: string, team: string, taskId: string, patch: Partial<Task>) => void;
  deleteTask: (initiativeId: string, team: string, taskId: string) => void;
  toggleTaskDone: (initiativeId: string, team: string, taskId: string) => void;
  setTaskStatus: (initiativeId: string, team: string, taskId: string, status: TaskStatus) => void;

  importJson: (ws: unknown) => void;
  applyPaste: (parsed: PasteParseResult) => { taskGroups: number; taskCount: number };
  resetWorkspace: () => void;
}

function persist(get: () => OkrState) {
  const { year, quarter, workspace } = get();
  saveOkrWorkspace(year, quarter, workspace);
}

function findInitiativeMut(ws: OkrWorkspace, initiativeId: string): Initiative | undefined {
  for (const o of ws.objectives) for (const kr of o.krs) {
    const it = kr.initiatives.find((i) => i.id === initiativeId);
    if (it) return it;
  }
  return undefined;
}

export const useOkrStore = create<OkrState>((set, get) => ({
  year: 0,
  quarter: "Q1",
  workspace: { meta: { chapter: "", period: { quarter: "Q1", year: 0, weekLabel: "" }, subteams: [], statusOptions: ["Done", "On Progress", "Hold"] }, objectives: [] },

  loadWorkspace: (year, quarter) => {
    const ws = loadOkrWorkspace(year, quarter);
    set({ year, quarter, workspace: ws });
  },

  addObjective: (title) => {
    set((s) => {
      const ws = clone(s.workspace);
      const objective: Objective = { id: generateId("obj"), title, krs: [] };
      ws.objectives.push(objective);
      return { workspace: ws };
    });
    persist(get);
  },

  updateObjective: (id, title) => {
    set((s) => {
      const ws = clone(s.workspace);
      const o = ws.objectives.find((x) => x.id === id);
      if (o) o.title = title;
      return { workspace: ws };
    });
    persist(get);
  },

  deleteObjective: (id) => {
    set((s) => {
      const ws = clone(s.workspace);
      ws.objectives = ws.objectives.filter((o) => o.id !== id);
      return { workspace: ws };
    });
    persist(get);
  },

  addKr: (objectiveId, title) => {
    set((s) => {
      const ws = clone(s.workspace);
      const o = ws.objectives.find((x) => x.id === objectiveId);
      if (o) {
        const kr: KeyResult = { id: generateId("kr"), title, initiatives: [] };
        o.krs.push(kr);
      }
      return { workspace: ws };
    });
    persist(get);
  },

  updateKr: (objectiveId, krId, title) => {
    set((s) => {
      const ws = clone(s.workspace);
      const o = ws.objectives.find((x) => x.id === objectiveId);
      const kr = o?.krs.find((k) => k.id === krId);
      if (kr) kr.title = title;
      return { workspace: ws };
    });
    persist(get);
  },

  deleteKr: (objectiveId, krId) => {
    set((s) => {
      const ws = clone(s.workspace);
      const o = ws.objectives.find((x) => x.id === objectiveId);
      if (o) o.krs = o.krs.filter((k) => k.id !== krId);
      return { workspace: ws };
    });
    persist(get);
  },

  addInitiative: (objectiveId, krId, title) => {
    set((s) => {
      const ws = clone(s.workspace);
      const o = ws.objectives.find((x) => x.id === objectiveId);
      const kr = o?.krs.find((k) => k.id === krId);
      if (kr) {
        const existingCodes = kr.initiatives.map((it) => Number(it.code.split(".")[1] || 0));
        const next = existingCodes.length ? Math.max(...existingCodes) + 1 : 1;
        const krIndex = o!.krs.findIndex((k) => k.id === krId) + 1;
        const initiative: Initiative = {
          id: generateId("init"),
          code: `${krIndex}.${next}`,
          title,
          tasks: Object.fromEntries(ws.meta.subteams.map((st) => [st.id, []])),
        };
        kr.initiatives.push(initiative);
      }
      return { workspace: ws };
    });
    persist(get);
  },

  updateInitiative: (objectiveId, krId, initiativeId, title) => {
    set((s) => {
      const ws = clone(s.workspace);
      const o = ws.objectives.find((x) => x.id === objectiveId);
      const kr = o?.krs.find((k) => k.id === krId);
      const it = kr?.initiatives.find((i) => i.id === initiativeId);
      if (it) it.title = title;
      return { workspace: ws };
    });
    persist(get);
  },

  deleteInitiative: (objectiveId, krId, initiativeId) => {
    set((s) => {
      const ws = clone(s.workspace);
      const o = ws.objectives.find((x) => x.id === objectiveId);
      const kr = o?.krs.find((k) => k.id === krId);
      if (kr) kr.initiatives = kr.initiatives.filter((i) => i.id !== initiativeId);
      return { workspace: ws };
    });
    persist(get);
  },

  addTask: (initiativeId, team, task) => {
    set((s) => {
      const ws = clone(s.workspace);
      const it = findInitiativeMut(ws, initiativeId);
      if (it) {
        if (!it.tasks[team]) it.tasks[team] = [];
        it.tasks[team].push({ ...task, id: generateId("task") });
      }
      return { workspace: ws };
    });
    persist(get);
  },

  updateTask: (initiativeId, team, taskId, patch) => {
    set((s) => {
      const ws = clone(s.workspace);
      const it = findInitiativeMut(ws, initiativeId);
      const task = it?.tasks[team]?.find((t) => t.id === taskId);
      if (task) Object.assign(task, patch);
      return { workspace: ws };
    });
    persist(get);
  },

  deleteTask: (initiativeId, team, taskId) => {
    set((s) => {
      const ws = clone(s.workspace);
      const it = findInitiativeMut(ws, initiativeId);
      if (it && it.tasks[team]) it.tasks[team] = it.tasks[team].filter((t) => t.id !== taskId);
      return { workspace: ws };
    });
    persist(get);
  },

  toggleTaskDone: (initiativeId, team, taskId) => {
    set((s) => {
      const ws = clone(s.workspace);
      const it = findInitiativeMut(ws, initiativeId);
      const task = it?.tasks[team]?.find((t) => t.id === taskId);
      if (task) task.status = task.status === "Done" ? "On Progress" : "Done";
      return { workspace: ws };
    });
    persist(get);
  },

  setTaskStatus: (initiativeId, team, taskId, status) => {
    set((s) => {
      const ws = clone(s.workspace);
      const it = findInitiativeMut(ws, initiativeId);
      const task = it?.tasks[team]?.find((t) => t.id === taskId);
      if (task) task.status = status;
      return { workspace: ws };
    });
    persist(get);
  },

  importJson: (raw) => {
    const s = get();
    const ws = normalizeOkrWorkspace(raw, s.year, s.quarter);
    set({ workspace: ws });
    persist(get);
  },

  applyPaste: (parsed) => {
    let result = { taskGroups: 0, taskCount: 0 };
    set((s) => {
      const ws = clone(s.workspace);
      result = applyPasteToWorkspace(ws, parsed);
      return { workspace: ws };
    });
    persist(get);
    return result;
  },

  resetWorkspace: () => {
    set((s) => ({ workspace: { ...s.workspace, objectives: [] } }));
    persist(get);
  },
}));
