import { useState } from "react";
import { Plus, MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { InitiativeCard } from "@/components/okr/initiative/InitiativeCard";
import { InitiativeFormDialog } from "@/components/okr/initiative/InitiativeFormDialog";
import { KrFormDialog } from "./KrFormDialog";
import { ConfirmDialog } from "@/components/common/ConfirmDialog";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { useOkrStore } from "@/store/okrStore";
import { krProgress } from "@/utils/progress";
import type { KeyResult } from "@/types/okr";

interface Props {
  objectiveId: string;
  kr: KeyResult;
  subteams: { id: string; label: string }[];
}

export function KrPanel({ objectiveId, kr, subteams }: Props) {
  const [addInitOpen, setAddInitOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const addInitiative = useOkrStore((s) => s.addInitiative);
  const updateKr = useOkrStore((s) => s.updateKr);
  const deleteKr = useOkrStore((s) => s.deleteKr);
  const progress = krProgress(kr);

  return (
    <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-soft)]">
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-[13px] font-semibold text-[var(--color-text)]">{kr.title}</p>
          <div className="mt-2 flex items-center gap-2.5">
            <Progress value={progress} className="w-48" />
            <span className="text-[11px] font-medium text-[var(--color-text-muted)]">{progress}%</span>
            <span className="text-[11px] text-[var(--color-text-subtle)]">· {kr.initiatives.length} initiative</span>
          </div>
        </div>
        <Button size="sm" variant="secondary" onClick={() => setAddInitOpen(true)}>
          <Plus className="h-3.5 w-3.5" /> Initiative
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="rounded-[var(--radius-sm)] p-1.5 text-[var(--color-text-subtle)] hover:bg-[var(--color-surface-muted)]">
              <MoreHorizontal className="h-4 w-4" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onSelect={() => setEditOpen(true)}><Pencil className="h-3.5 w-3.5" /> Edit KR</DropdownMenuItem>
            <DropdownMenuItem onSelect={() => setDeleteOpen(true)} className="text-red-600"><Trash2 className="h-3.5 w-3.5" /> Hapus KR</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="mt-3 space-y-2.5">
        {kr.initiatives.map((it) => (
          <InitiativeCard key={it.id} objectiveId={objectiveId} krId={kr.id} initiative={it} subteams={subteams} />
        ))}
        {kr.initiatives.length === 0 && (
          <p className="rounded-[var(--radius-md)] border border-dashed border-[var(--color-border-strong)] py-6 text-center text-[12px] text-[var(--color-text-subtle)]">
            Belum ada initiative di KR ini.
          </p>
        )}
      </div>

      <InitiativeFormDialog open={addInitOpen} onOpenChange={setAddInitOpen} onSubmit={(title) => addInitiative(objectiveId, kr.id, title)} />
      <KrFormDialog open={editOpen} onOpenChange={setEditOpen} initialTitle={kr.title} onSubmit={(title) => updateKr(objectiveId, kr.id, title)} />
      <ConfirmDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        title="Hapus Key Result?"
        description={`KR "${kr.title}" beserta seluruh initiative & task-nya akan dihapus.`}
        onConfirm={() => deleteKr(objectiveId, kr.id)}
      />
    </div>
  );
}
