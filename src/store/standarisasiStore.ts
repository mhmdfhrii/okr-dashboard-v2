import { create } from "zustand";
import type { StandarisasiWorkspace, Metric, ActivityLogEntry, UltimateGoal, UltimateGoalItem } from "@/types/standarisasi";
import type { Quarter } from "@/types/common";
import { loadStdWorkspace, saveStdWorkspace } from "@/utils/storage";
import { generateId } from "@/utils/id";
import { normalizeStdWorkspace } from "@/utils/normalize";

const clone = <T>(o: T): T => JSON.parse(JSON.stringify(o));

interface StdState {
  year: number;
  quarter: Quarter;
  workspace: StandarisasiWorkspace;

  loadWorkspace: (year: number, quarter: Quarter) => void;

  addMetric: (m: Omit<Metric, "id" | "history">) => void;
  updateMetric: (id: string, patch: Partial<Metric>) => void;
  deleteMetric: (id: string) => void;

  addActivity: (a: Omit<ActivityLogEntry, "id">) => void;
  updateActivity: (id: string, patch: Partial<ActivityLogEntry>) => void;
  deleteActivity: (id: string) => void;

  addGoal: (title: string) => void;
  deleteGoal: (id: string) => void;
  addGoalItem: (goalId: string, text: string) => void;
  toggleGoalItem: (goalId: string, itemId: string) => void;
  deleteGoalItem: (goalId: string, itemId: string) => void;

  importJson: (ws: unknown) => void;
}

function persist(get: () => StdState) {
  const { year, quarter, workspace } = get();
  saveStdWorkspace(year, quarter, workspace);
}

export const useStandarisasiStore = create<StdState>((set, get) => ({
  year: 0,
  quarter: "Q1",
  workspace: { meta: { chapter: "", period: { quarter: "Q1", year: 0 } }, metrics: [], activityLog: [], ultimateGoals: [] },

  loadWorkspace: (year, quarter) => {
    const ws = loadStdWorkspace(year, quarter);
    set({ year, quarter, workspace: ws });
  },

  addMetric: (m) => {
    set((s) => {
      const ws = clone(s.workspace);
      ws.metrics.push({ ...m, id: generateId("metric"), history: [] });
      return { workspace: ws };
    });
    persist(get);
  },

  updateMetric: (id, patch) => {
    set((s) => {
      const ws = clone(s.workspace);
      const m = ws.metrics.find((x) => x.id === id);
      if (m) Object.assign(m, patch);
      return { workspace: ws };
    });
    persist(get);
  },

  deleteMetric: (id) => {
    set((s) => {
      const ws = clone(s.workspace);
      ws.metrics = ws.metrics.filter((m) => m.id !== id);
      return { workspace: ws };
    });
    persist(get);
  },

  addActivity: (a) => {
    set((s) => {
      const ws = clone(s.workspace);
      ws.activityLog.unshift({ ...a, id: generateId("act") });
      return { workspace: ws };
    });
    persist(get);
  },

  updateActivity: (id, patch) => {
    set((s) => {
      const ws = clone(s.workspace);
      const a = ws.activityLog.find((x) => x.id === id);
      if (a) Object.assign(a, patch);
      return { workspace: ws };
    });
    persist(get);
  },

  deleteActivity: (id) => {
    set((s) => {
      const ws = clone(s.workspace);
      ws.activityLog = ws.activityLog.filter((a) => a.id !== id);
      return { workspace: ws };
    });
    persist(get);
  },

  addGoal: (title) => {
    set((s) => {
      const ws = clone(s.workspace);
      const goal: UltimateGoal = { id: generateId("goal"), title, items: [] };
      ws.ultimateGoals.push(goal);
      return { workspace: ws };
    });
    persist(get);
  },

  deleteGoal: (id) => {
    set((s) => {
      const ws = clone(s.workspace);
      ws.ultimateGoals = ws.ultimateGoals.filter((g) => g.id !== id);
      return { workspace: ws };
    });
    persist(get);
  },

  addGoalItem: (goalId, text) => {
    set((s) => {
      const ws = clone(s.workspace);
      const goal = ws.ultimateGoals.find((g) => g.id === goalId);
      if (goal) {
        const item: UltimateGoalItem = { id: generateId("goalitem"), text, done: false };
        goal.items.push(item);
      }
      return { workspace: ws };
    });
    persist(get);
  },

  toggleGoalItem: (goalId, itemId) => {
    set((s) => {
      const ws = clone(s.workspace);
      const goal = ws.ultimateGoals.find((g) => g.id === goalId);
      const item = goal?.items.find((i) => i.id === itemId);
      if (item) item.done = !item.done;
      return { workspace: ws };
    });
    persist(get);
  },

  deleteGoalItem: (goalId, itemId) => {
    set((s) => {
      const ws = clone(s.workspace);
      const goal = ws.ultimateGoals.find((g) => g.id === goalId);
      if (goal) goal.items = goal.items.filter((i) => i.id !== itemId);
      return { workspace: ws };
    });
    persist(get);
  },

  importJson: (raw) => {
    const s = get();
    const ws = normalizeStdWorkspace(raw, s.year, s.quarter);
    set({ workspace: ws });
    persist(get);
  },
}));
