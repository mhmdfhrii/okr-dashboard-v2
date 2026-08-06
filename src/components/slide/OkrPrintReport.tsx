import { StatusChip } from "@/components/common/StatusChip";
import { krProgress } from "@/utils/progress";
import type { Objective, OkrWorkspace, SubTeamMeta, Task } from "@/types/okr";

function TaskLine({ task }: { task: Task }) {
  return (
    <div className="py-1.5">
      <div className="flex items-start gap-2">
        <StatusChip status={task.status} className="mt-0.5 shrink-0" />
        <p className="text-[12.5px] leading-snug text-[var(--color-text)]">{task.text}</p>
      </div>
      {task.detail && <p className="ml-[62px] mt-0.5 text-[11.5px] italic leading-snug text-[var(--color-text-subtle)]">{task.detail}</p>}
    </div>
  );
}

interface Props {
  workspace: OkrWorkspace;
  objective: Objective | undefined;
}

export function OkrPrintReport({ workspace, objective }: Props) {
  const subteams: SubTeamMeta[] = workspace.meta.subteams;

  if (!objective) {
    return <p className="p-10 text-center text-[13px] text-[var(--color-text-subtle)]">Belum ada Objective untuk ditampilkan.</p>;
  }

  const allTasks = objective.krs.flatMap((kr) => kr.initiatives.flatMap((it) => Object.values(it.tasks).flat()));
  const counts = {
    Done: allTasks.filter((t) => t.status === "Done").length,
    "On Progress": allTasks.filter((t) => t.status === "On Progress").length,
    Hold: allTasks.filter((t) => t.status === "Hold").length,
  };

  return (
    <div className="print-slide mx-auto max-w-5xl bg-[var(--color-surface)] px-10 py-8">
      <div className="flex items-start justify-between border-b border-[var(--color-border)] pb-5">
        <div>
          <p className="mono-tag text-[var(--color-text-subtle)]">
            {workspace.meta.chapter.toUpperCase()} · <span className="text-[var(--color-accent)]">{workspace.meta.period.quarter} {workspace.meta.period.year}</span> · {objective.title.toUpperCase()}
          </p>
          <h1 className="mt-2 max-w-3xl text-[24px] font-semibold leading-tight text-[var(--color-text)]">{objective.title}</h1>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-2">
          <div className="flex gap-2">
            {objective.krs.map((kr, i) => (
              <div key={kr.id} className="rounded-[var(--radius-md)] border border-[var(--color-border)] px-3 py-2 text-center">
                <p className="mono-tag text-[var(--color-text-subtle)]">KR {i + 1}</p>
                <p className="text-[17px] font-semibold text-[var(--color-text)]">{krProgress(kr)}%</p>
              </div>
            ))}
          </div>
          <div className="flex gap-1.5">
            <StatusChip status="Done" >{counts.Done} DONE</StatusChip>
            <StatusChip status="On Progress">{counts["On Progress"]} PROG</StatusChip>
            <StatusChip status="Hold">{counts.Hold} HOLD</StatusChip>
          </div>
        </div>
      </div>

      <div className="mt-6 space-y-7">
        {objective.krs.map((kr, i) => (
          <section key={kr.id}>
            <div className="flex items-start justify-between gap-4 border-b border-[var(--color-border)] pb-2.5">
              <p className="text-[13.5px] font-semibold text-[var(--color-text)]">
                <span className="mr-1.5 text-[var(--color-accent)]">KR {i + 1}</span>
                {kr.title}
              </p>
              <span className="shrink-0 text-[15px] font-semibold text-[var(--color-text)]">{krProgress(kr)}%</span>
            </div>

            <div className="mt-3 space-y-4">
              {kr.initiatives.map((it) => (
                <div key={it.id}>
                  <p className="mb-2 text-[12px]">
                    <span className="mono-tag mr-1.5 text-[var(--color-text-subtle)]">INITIATIVE {it.code}</span>
                    <span className="font-medium text-[var(--color-text)]">{it.title}</span>
                  </p>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {subteams.map((team) => (
                      <div key={team.id} className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-canvas)] p-3">
                        <p className="mb-1 text-[10.5px] font-semibold uppercase tracking-wide text-[var(--color-text-subtle)]">{team.label}</p>
                        <div className="divide-y divide-[var(--color-border)]">
                          {(it.tasks[team.id] || []).map((task) => <TaskLine key={task.id} task={task} />)}
                          {(it.tasks[team.id] || []).length === 0 && (
                            <p className="py-2 text-[11.5px] text-[var(--color-text-subtle)]">Tidak ada task.</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              {kr.initiatives.length === 0 && <p className="text-[12px] text-[var(--color-text-subtle)]">Belum ada initiative.</p>}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
