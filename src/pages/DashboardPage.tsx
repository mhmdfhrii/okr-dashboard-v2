import { CheckCircle2, Clock, PauseCircle, ListTodo, Target, Layers } from "lucide-react";
import { SummaryCard } from "@/components/dashboard/cards/SummaryCard";
import { useOkrStore } from "@/store/okrStore";
import { useStandarisasiStore } from "@/store/standarisasiStore";
import { workspaceSummary } from "@/utils/progress";
import { EmptyState } from "@/components/common/EmptyState";

export function DashboardPage() {
  const workspace = useOkrStore((s) => s.workspace);
  const stdWorkspace = useStandarisasiStore((s) => s.workspace);
  const summary = workspaceSummary(workspace);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-[17px] font-semibold text-[var(--color-text)]">
          Dashboard — {workspace.meta.period.quarter} {workspace.meta.period.year}
        </h1>
        <p className="text-[12.5px] text-[var(--color-text-muted)]">Ringkasan realtime seluruh workspace aktif.</p>
      </div>

      {summary.totalTasks === 0 && summary.totalObjectives === 0 ? (
        <EmptyState
          icon={Target}
          title="Workspace kosong"
          description="Belum ada data di quarter ini. Buka menu OKR untuk mulai menambahkan Objective."
        />
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            <SummaryCard label="Done" value={summary.doneCount} icon={CheckCircle2} tone="done" />
            <SummaryCard label="On Progress" value={summary.onProgressCount} icon={Clock} tone="progress" />
            <SummaryCard label="Hold" value={summary.holdCount} icon={PauseCircle} tone="hold" />
            <SummaryCard label="Total Task" value={summary.totalTasks} icon={ListTodo} />
            <SummaryCard label="Initiative" value={summary.totalInitiatives} icon={Layers} />
            <SummaryCard label="Key Result" value={summary.totalKrs} icon={Target} />
          </div>

          <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
            <p className="mb-2 text-[12px] font-semibold uppercase tracking-wide text-[var(--color-text-subtle)]">Standarisasi</p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <SummaryCard label="Metrics" value={stdWorkspace.metrics.length} icon={Layers} />
              <SummaryCard label="Activity Log" value={stdWorkspace.activityLog.length} icon={ListTodo} />
              <SummaryCard label="Ultimate Goals" value={stdWorkspace.ultimateGoals.length} icon={Target} />
              <SummaryCard
                label="Goal Items Done"
                value={stdWorkspace.ultimateGoals.reduce((a, g) => a + g.items.filter((i) => i.done).length, 0)}
                icon={CheckCircle2}
                tone="done"
              />
            </div>
          </div>
        </>
      )}
    </div>
  );
}
