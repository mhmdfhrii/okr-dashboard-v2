export type TaskStatus = "Done" | "On Progress" | "Hold";

export const TASK_STATUSES: TaskStatus[] = ["Done", "On Progress", "Hold"];

export interface Task {
  id: string;
  status: TaskStatus;
  text: string;
  detail?: string;
  pic?: string;
  dueDate?: string; // ISO date string
}

/** Sub-team id is not hardcoded to 2 values in the type system, but the
 *  workspace meta declares which sub-teams exist (default: data, design). */
export type SubTeamId = string;

export interface Initiative {
  id: string;
  code: string; // e.g. "1.1" — unique within its KR, sequential
  title: string;
  tasks: Record<SubTeamId, Task[]>;
}

export interface KeyResult {
  id: string;
  title: string;
  initiatives: Initiative[];
}

export interface Objective {
  id: string;
  title: string;
  krs: KeyResult[];
}

export interface SubTeamMeta {
  id: SubTeamId;
  label: string;
}

export interface WorkspacePeriod {
  quarter: "Q1" | "Q2" | "Q3" | "Q4";
  year: number;
  weekLabel: string;
}

export interface OkrMeta {
  chapter: string;
  period: WorkspacePeriod;
  subteams: SubTeamMeta[];
  statusOptions: TaskStatus[];
}

export interface OkrWorkspace {
  meta: OkrMeta;
  objectives: Objective[];
}

export interface OkrSummary {
  doneCount: number;
  onProgressCount: number;
  holdCount: number;
  totalTasks: number;
  totalInitiatives: number;
  totalKrs: number;
  totalObjectives: number;
}
