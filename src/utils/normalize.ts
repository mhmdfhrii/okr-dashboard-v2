/**
 * Defensive normalization for imported JSON. Any missing/invalid field is
 * filled with a safe default instead of letting the app crash downstream.
 */
import type { OkrWorkspace, Objective, KeyResult, Initiative, Task, TaskStatus, SubTeamMeta } from "@/types/okr";
import type { StandarisasiWorkspace, Metric, ActivityLogEntry, UltimateGoal, UltimateGoalItem } from "@/types/standarisasi";
import { defaultOkrMeta, DEFAULT_SUBTEAMS, DEFAULT_CHAPTER } from "@/constants";
import { generateId } from "./id";

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
const str = (v: unknown, fallback = ""): string => (typeof v === "string" ? v : fallback);
const arr = <T,>(v: unknown): T[] => (Array.isArray(v) ? (v as T[]) : []);

const VALID_TASK_STATUS: TaskStatus[] = ["Done", "On Progress", "Hold"];

function normalizeTask(raw: unknown): Task | null {
  if (!isObj(raw)) return null;
  const status = VALID_TASK_STATUS.includes(raw.status as TaskStatus) ? (raw.status as TaskStatus) : "On Progress";
  return {
    id: str(raw.id) || generateId("task"),
    status,
    text: str(raw.text),
    detail: raw.detail ? str(raw.detail) : undefined,
    pic: raw.pic ? str(raw.pic) : undefined,
    dueDate: raw.dueDate ? str(raw.dueDate) : undefined,
  };
}

function normalizeInitiative(raw: unknown, subteamIds: string[], fallbackCode: string): Initiative | null {
  if (!isObj(raw)) return null;
  const rawTasks = isObj(raw.tasks) ? raw.tasks : {};
  const tasks: Record<string, Task[]> = {};
  subteamIds.forEach((id) => {
    tasks[id] = arr<unknown>(rawTasks[id]).map(normalizeTask).filter((t): t is Task => t !== null);
  });
  return {
    id: str(raw.id) || generateId("init"),
    code: str(raw.code) || fallbackCode,
    title: str(raw.title),
    tasks,
  };
}

function normalizeKr(raw: unknown, subteamIds: string[], krIndex: number): KeyResult | null {
  if (!isObj(raw)) return null;
  const initiatives = arr<unknown>(raw.initiatives)
    .map((it, i) => normalizeInitiative(it, subteamIds, `${krIndex}.${i + 1}`))
    .filter((it): it is Initiative => it !== null);
  return { id: str(raw.id) || generateId("kr"), title: str(raw.title), initiatives };
}

function normalizeObjective(raw: unknown, subteamIds: string[]): Objective | null {
  if (!isObj(raw)) return null;
  const krs = arr<unknown>(raw.krs)
    .map((kr, i) => normalizeKr(kr, subteamIds, i + 1))
    .filter((kr): kr is KeyResult => kr !== null);
  return { id: str(raw.id) || generateId("obj"), title: str(raw.title), krs };
}

export function normalizeOkrWorkspace(raw: unknown, fallbackYear: number, fallbackQuarter: OkrWorkspace["meta"]["period"]["quarter"]): OkrWorkspace {
  if (!isObj(raw)) return { meta: defaultOkrMeta(fallbackQuarter, fallbackYear), objectives: [] };

  const rawMeta = isObj(raw.meta) ? raw.meta : {};
  const rawPeriod = isObj(rawMeta.period) ? rawMeta.period : {};
  const rawSubteams = arr<unknown>(rawMeta.subteams)
    .map((st) => (isObj(st) ? { id: str(st.id), label: str(st.label) || str(st.id) } : null))
    .filter((st): st is SubTeamMeta => !!st && st.id !== "");
  const subteams = rawSubteams.length > 0 ? rawSubteams : DEFAULT_SUBTEAMS;
  const subteamIds = subteams.map((s) => s.id);

  const validQuarters = ["Q1", "Q2", "Q3", "Q4"];
  const quarter = validQuarters.includes(rawPeriod.quarter as string) ? (rawPeriod.quarter as OkrWorkspace["meta"]["period"]["quarter"]) : fallbackQuarter;
  const year = typeof rawPeriod.year === "number" ? rawPeriod.year : fallbackYear;

  return {
    meta: {
      chapter: str(rawMeta.chapter) || DEFAULT_CHAPTER,
      period: { quarter, year, weekLabel: str(rawPeriod.weekLabel) },
      subteams,
      statusOptions: ["Done", "On Progress", "Hold"],
    },
    objectives: arr<unknown>(raw.objectives)
      .map((o) => normalizeObjective(o, subteamIds))
      .filter((o): o is Objective => o !== null),
  };
}

function normalizeMetric(raw: unknown): Metric | null {
  if (!isObj(raw)) return null;
  const validFormats = ["percent", "number", "fraction"];
  return {
    id: str(raw.id) || generateId("metric"),
    name: str(raw.name),
    category: raw.category ? str(raw.category) : undefined,
    format: validFormats.includes(raw.format as string) ? (raw.format as Metric["format"]) : "percent",
    baseline: typeof raw.baseline === "number" ? raw.baseline : 0,
    target: typeof raw.target === "number" ? raw.target : 100,
    current: typeof raw.current === "number" ? raw.current : 0,
    unit: raw.unit ? str(raw.unit) : undefined,
    history: arr<unknown>(raw.history)
      .map((p) => (isObj(p) ? { label: str(p.label), value: typeof p.value === "number" ? p.value : 0 } : null))
      .filter((p): p is { label: string; value: number } => p !== null),
  };
}

function normalizeActivity(raw: unknown): ActivityLogEntry | null {
  if (!isObj(raw)) return null;
  const validStatuses = ["Done", "On Track", "At Risk"];
  return {
    id: str(raw.id) || generateId("act"),
    date: str(raw.date),
    metric: str(raw.metric),
    activity: str(raw.activity),
    pillar: str(raw.pillar),
    pic: str(raw.pic),
    status: validStatuses.includes(raw.status as string) ? (raw.status as ActivityLogEntry["status"]) : "On Track",
    impact: raw.impact ? str(raw.impact) : undefined,
  };
}

function normalizeGoal(raw: unknown): UltimateGoal | null {
  if (!isObj(raw)) return null;
  const items = arr<unknown>(raw.items)
    .map((it): UltimateGoalItem | null => (isObj(it) ? { id: str(it.id) || generateId("goalitem"), text: str(it.text), done: !!it.done } : null))
    .filter((it): it is UltimateGoalItem => it !== null);
  return { id: str(raw.id) || generateId("goal"), title: str(raw.title), items };
}

export function normalizeStdWorkspace(raw: unknown, fallbackYear: number, fallbackQuarter: StandarisasiWorkspace["meta"]["period"]["quarter"]): StandarisasiWorkspace {
  if (!isObj(raw)) return { meta: { chapter: DEFAULT_CHAPTER, period: { quarter: fallbackQuarter, year: fallbackYear } }, metrics: [], activityLog: [], ultimateGoals: [] };

  const rawMeta = isObj(raw.meta) ? raw.meta : {};
  const rawPeriod = isObj(rawMeta.period) ? rawMeta.period : {};
  const validQuarters = ["Q1", "Q2", "Q3", "Q4"];
  const quarter = validQuarters.includes(rawPeriod.quarter as string) ? (rawPeriod.quarter as StandarisasiWorkspace["meta"]["period"]["quarter"]) : fallbackQuarter;
  const year = typeof rawPeriod.year === "number" ? rawPeriod.year : fallbackYear;

  return {
    meta: { chapter: str(rawMeta.chapter) || DEFAULT_CHAPTER, period: { quarter, year } },
    metrics: arr<unknown>(raw.metrics).map(normalizeMetric).filter((m): m is Metric => m !== null),
    activityLog: arr<unknown>(raw.activityLog).map(normalizeActivity).filter((a): a is ActivityLogEntry => a !== null),
    ultimateGoals: arr<unknown>(raw.ultimateGoals).map(normalizeGoal).filter((g): g is UltimateGoal => g !== null),
  };
}
