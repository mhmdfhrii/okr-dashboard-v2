import { useState } from "react";
import { MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { TrendChart } from "@/components/charts/TrendChart";
import { Progress } from "@/components/ui/progress";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import type { Metric } from "@/types/standarisasi";
import { useStandarisasiStore } from "@/store/standarisasiStore";
import { ConfirmDialog } from "@/components/common/ConfirmDialog";
import { MetricFormDialog } from "@/components/forms/MetricFormDialog";

export function MetricCard({ metric }: { metric: Metric }) {
  const updateMetric = useStandarisasiStore((s) => s.updateMetric);
  const deleteMetric = useStandarisasiStore((s) => s.deleteMetric);
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const range = Math.max(1, metric.target - metric.baseline);
  const progressToTarget = Math.round(Math.max(0, Math.min(1, (metric.current - metric.baseline) / range)) * 100);

  return (
    <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[13px] font-semibold text-[var(--color-text)]">{metric.name}</p>
          <p className="mt-0.5 text-[22px] font-semibold tabular-nums text-[var(--color-text)]">
            {metric.current}
            {metric.unit && <span className="ml-1 text-[12px] font-normal text-[var(--color-text-muted)]">{metric.unit}</span>}
          </p>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="rounded-[var(--radius-sm)] p-1 text-[var(--color-text-subtle)] hover:bg-[var(--color-surface-muted)]">
              <MoreHorizontal className="h-4 w-4" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onSelect={() => setEditOpen(true)}><Pencil className="h-3.5 w-3.5" /> Edit</DropdownMenuItem>
            <DropdownMenuItem onSelect={() => setDeleteOpen(true)} className="text-red-600"><Trash2 className="h-3.5 w-3.5" /> Hapus</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="mt-3 flex items-center gap-2">
        <Progress value={progressToTarget} className="flex-1" />
        <span className="text-[11px] text-[var(--color-text-subtle)]">Target {metric.target}{metric.unit}</span>
      </div>

      <div className="mt-3">
        <TrendChart data={metric.history} />
      </div>

      <MetricFormDialog
        open={editOpen}
        onOpenChange={setEditOpen}
        initial={metric}
        onSubmit={(values) => updateMetric(metric.id, values)}
      />

      <ConfirmDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        title="Hapus metric?"
        description={`Metric "${metric.name}" akan dihapus.`}
        onConfirm={() => deleteMetric(metric.id)}
      />
    </div>
  );
}
