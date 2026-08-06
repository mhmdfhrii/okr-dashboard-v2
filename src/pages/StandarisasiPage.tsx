import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MetricCard } from "@/components/standard/MetricCard";
import { ActivityTimeline } from "@/components/standard/ActivityTimeline";
import { UltimateGoals } from "@/components/standard/UltimateGoals";
import { MetricFormDialog } from "@/components/forms/MetricFormDialog";
import { ActivityFormDialog } from "@/components/forms/ActivityFormDialog";
import { EmptyState } from "@/components/common/EmptyState";
import { useStandarisasiStore } from "@/store/standarisasiStore";
import { ClipboardCheck } from "lucide-react";

export function StandarisasiPage() {
  const workspace = useStandarisasiStore((s) => s.workspace);
  const addMetric = useStandarisasiStore((s) => s.addMetric);
  const addActivity = useStandarisasiStore((s) => s.addActivity);
  const [metricOpen, setMetricOpen] = useState(false);
  const [activityOpen, setActivityOpen] = useState(false);

  const isEmpty = workspace.metrics.length === 0 && workspace.activityLog.length === 0 && workspace.ultimateGoals.length === 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[17px] font-semibold text-[var(--color-text)]">
            Standarisasi — {workspace.meta.period.quarter} {workspace.meta.period.year}
          </h1>
          <p className="text-[12.5px] text-[var(--color-text-muted)]">{workspace.meta.chapter}</p>
        </div>
      </div>

      {isEmpty ? (
        <EmptyState
          icon={ClipboardCheck}
          title="Belum ada data Standarisasi"
          description="Tambahkan metric pertama untuk memulai tracking di quarter ini."
          actionLabel="Tambah Metric"
          onAction={() => setMetricOpen(true)}
        />
      ) : (
        <>
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-semibold uppercase tracking-wide text-[var(--color-text-subtle)]">Metric Cards</span>
              <Button size="sm" onClick={() => setMetricOpen(true)}><Plus className="h-3.5 w-3.5" /> Metric</Button>
            </div>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
              {workspace.metrics.map((m) => <MetricCard key={m.id} metric={m} />)}
            </div>
          </section>

          <section className="space-y-3">
            <span className="text-[12px] font-semibold uppercase tracking-wide text-[var(--color-text-subtle)]">Ultimate Goals</span>
            <UltimateGoals goals={workspace.ultimateGoals} />
          </section>

          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-semibold uppercase tracking-wide text-[var(--color-text-subtle)]">Activity Timeline</span>
              <Button size="sm" onClick={() => setActivityOpen(true)}><Plus className="h-3.5 w-3.5" /> Activity</Button>
            </div>
            <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
              <ActivityTimeline entries={workspace.activityLog} />
            </div>
          </section>
        </>
      )}

      <MetricFormDialog open={metricOpen} onOpenChange={setMetricOpen} onSubmit={addMetric} />
      <ActivityFormDialog open={activityOpen} onOpenChange={setActivityOpen} onSubmit={addActivity} />
    </div>
  );
}
