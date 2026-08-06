import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { StatusChip } from "@/components/common/StatusChip";
import { formatDate } from "@/utils/date";
import { useStandarisasiStore } from "@/store/standarisasiStore";
import { ActivityFormDialog } from "@/components/forms/ActivityFormDialog";
import { ConfirmDialog } from "@/components/common/ConfirmDialog";
import type { ActivityLogEntry } from "@/types/standarisasi";

export function ActivityTimeline({ entries }: { entries: ActivityLogEntry[] }) {
  const updateActivity = useStandarisasiStore((s) => s.updateActivity);
  const deleteActivity = useStandarisasiStore((s) => s.deleteActivity);
  const [editTarget, setEditTarget] = useState<ActivityLogEntry | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<ActivityLogEntry | null>(null);

  if (entries.length === 0) {
    return <p className="py-6 text-center text-[12px] text-[var(--color-text-subtle)]">Belum ada aktivitas tercatat.</p>;
  }

  return (
    <div className="space-y-0">
      {entries.map((e, i) => (
        <div key={e.id} className="group relative flex gap-3 pb-4 pl-1 last:pb-0">
          <div className="flex flex-col items-center">
            <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[var(--color-accent)]" />
            {i !== entries.length - 1 && <span className="w-px flex-1 bg-[var(--color-border)]" />}
          </div>
          <div className="min-w-0 flex-1 pb-1">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[12.5px] font-medium text-[var(--color-text)]">{e.activity}</p>
                <p className="mt-0.5 text-[11px] text-[var(--color-text-subtle)]">
                  {formatDate(e.date)} · {e.pillar} · PIC {e.pic}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-1">
                <StatusChip status={e.status} />
                <button
                  onClick={() => setEditTarget(e)}
                  className="rounded p-0.5 text-[var(--color-text-subtle)] opacity-0 hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-text)] group-hover:opacity-100"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => setDeleteTarget(e)}
                  className="rounded p-0.5 text-[var(--color-text-subtle)] opacity-0 hover:bg-[var(--color-surface-muted)] hover:text-red-600 group-hover:opacity-100"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
            {e.impact && <p className="mt-1 text-[11.5px] text-[var(--color-text-muted)]">{e.impact}</p>}
          </div>
        </div>
      ))}

      <ActivityFormDialog
        open={!!editTarget}
        onOpenChange={(v) => !v && setEditTarget(null)}
        initial={editTarget ?? undefined}
        onSubmit={(values) => editTarget && updateActivity(editTarget.id, values)}
      />

      <ConfirmDialog
        open={!!deleteTarget}
        onOpenChange={(v) => !v && setDeleteTarget(null)}
        title="Hapus activity?"
        description={`Activity "${deleteTarget?.activity}" akan dihapus.`}
        onConfirm={() => deleteTarget && deleteActivity(deleteTarget.id)}
      />
    </div>
  );
}
