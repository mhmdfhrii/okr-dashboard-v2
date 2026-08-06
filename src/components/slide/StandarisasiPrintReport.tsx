import { StatusChip } from "@/components/common/StatusChip";
import { formatDate } from "@/utils/date";
import { formatMetricValue, metricTargetProgress, goalProgress } from "@/utils/progress";
import type { StandarisasiWorkspace, Metric, ActivityLogEntry } from "@/types/standarisasi";

function MetricRow({ metric, activities }: { metric: Metric; activities: ActivityLogEntry[] }) {
  const pct = metricTargetProgress(metric);
  return (
    <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-3.5">
      <div className="flex items-start justify-between">
        <p className="text-[13px] font-medium text-[var(--color-text)]">{metric.name}</p>
        <p className="shrink-0 text-[16px] font-semibold text-[var(--color-text)]">
          {formatMetricValue(metric)}{" "}
          <span className={metric.current >= metric.baseline ? "text-[var(--color-done)]" : "text-red-500"}>
            {metric.current >= metric.baseline ? "▲" : "▼"}
          </span>
        </p>
      </div>

      <div className="mt-2.5">
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--color-surface-muted)]">
          <div className="h-full rounded-full bg-[var(--color-accent)]" style={{ width: `${pct}%` }} />
        </div>
        <div className="mt-1 flex items-center justify-between text-[10.5px] text-[var(--color-text-subtle)]">
          <span>{metric.baseline}</span>
          <span>{pct}% ke target</span>
          <span>{metric.target}</span>
        </div>
      </div>

      {activities.length > 0 && (
        <div className="mt-3 space-y-1.5 border-t border-[var(--color-border)] pt-2.5">
          {activities.map((a) => (
            <div key={a.id} className="flex items-start gap-2">
              <StatusChip status={a.status} className="mt-0.5 shrink-0" />
              <p className="text-[11.5px] leading-snug text-[var(--color-text-muted)]">
                {a.activity}
                {a.impact && <> — {a.impact}</>}
                {a.pic && <span className="text-[var(--color-text-subtle)]"> · {a.pic}</span>}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function StandarisasiPrintReport({ workspace }: { workspace: StandarisasiWorkspace }) {
  const counts = {
    Done: workspace.activityLog.filter((a) => a.status === "Done").length,
    "On Track": workspace.activityLog.filter((a) => a.status === "On Track").length,
    "At Risk": workspace.activityLog.filter((a) => a.status === "At Risk").length,
  };

  const groups = new Map<string, Metric[]>();
  workspace.metrics.forEach((m) => {
    const key = m.category || "Metrics";
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(m);
  });

  const activitiesFor = (metricName: string) => workspace.activityLog.filter((a) => a.metric === metricName);

  const isEmpty = workspace.metrics.length === 0 && workspace.ultimateGoals.length === 0;

  return (
    <div className="print-slide mx-auto max-w-5xl bg-[var(--color-surface)] px-10 py-8">
      <div className="flex items-start justify-between border-b border-[var(--color-border)] pb-5">
        <div>
          <p className="mono-tag text-[var(--color-text-subtle)]">
            {workspace.meta.chapter.toUpperCase()} — TELKOM INDONESIA · <span className="text-[var(--color-accent)]">STATUS {formatDate(new Date().toISOString())}</span>
          </p>
          <h1 className="mt-2 text-[24px] font-semibold leading-tight text-[var(--color-text)]">
            Standardisasi {workspace.meta.chapter} {workspace.meta.period.year}
          </h1>
        </div>
        <div className="flex shrink-0 gap-1.5">
          <StatusChip status="Done">{counts.Done} DONE</StatusChip>
          <StatusChip status="On Track">{counts["On Track"]} ON TRACK</StatusChip>
          <StatusChip status="At Risk">{counts["At Risk"]} AT RISK</StatusChip>
        </div>
      </div>

      {isEmpty ? (
        <p className="py-12 text-center text-[13px] text-[var(--color-text-subtle)]">Belum ada data Standarisasi untuk quarter ini.</p>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_300px]">
          <div className="space-y-6">
            {Array.from(groups.entries()).map(([category, metrics]) => (
              <section key={category} className="space-y-2.5">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-[var(--color-accent)]">{category}</p>
                <div className="space-y-2.5">
                  {metrics.map((m) => (
                    <MetricRow key={m.id} metric={m} activities={activitiesFor(m.name)} />
                  ))}
                </div>
              </section>
            ))}
          </div>

          <aside className="h-fit rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-canvas)] p-4">
            <p className="mono-tag text-[var(--color-text-subtle)]">
              ULTIMATE GOALS · {workspace.meta.period.quarter} {workspace.meta.period.year}
            </p>
            <div className="mt-3 space-y-2.5">
              {workspace.ultimateGoals.map((g) => (
                <div key={g.id}>
                  <div className="flex items-start gap-1.5">
                    <span className="mt-0.5 shrink-0 text-[var(--color-accent)]">→</span>
                    <p className="text-[12px] leading-snug text-[var(--color-text)]">
                      {g.title} <span className="text-[var(--color-text-subtle)]">({goalProgress(g.items)}%)</span>
                    </p>
                  </div>
                </div>
              ))}
              {workspace.ultimateGoals.length === 0 && (
                <p className="text-[11.5px] text-[var(--color-text-subtle)]">Belum ada Ultimate Goal.</p>
              )}
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
