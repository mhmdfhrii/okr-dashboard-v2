import { useState } from "react";
import { motion } from "framer-motion";
import { MoreHorizontal, Pencil, Trash2, ChevronDown } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { TaskGrid } from "@/components/okr/task/TaskGrid";
import { InitiativeFormDialog } from "./InitiativeFormDialog";
import { ConfirmDialog } from "@/components/common/ConfirmDialog";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { useOkrStore } from "@/store/okrStore";
import { initiativeProgress } from "@/utils/progress";
import type { Initiative } from "@/types/okr";
import { cn } from "@/lib/utils";

interface Props {
  objectiveId: string;
  krId: string;
  initiative: Initiative;
  subteams: { id: string; label: string }[];
}

export function InitiativeCard({ objectiveId, krId, initiative, subteams }: Props) {
  const [expanded, setExpanded] = useState(true);
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const updateInitiative = useOkrStore((s) => s.updateInitiative);
  const deleteInitiative = useOkrStore((s) => s.deleteInitiative);
  const progress = initiativeProgress(initiative);
  const taskCount = Object.values(initiative.tasks).flat().length;

  return (
    <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-canvas)]">
      <div className="flex items-start gap-3 p-3">
        <button
          onClick={() => setExpanded((e) => !e)}
          className="mt-0.5 rounded-[var(--radius-sm)] p-0.5 text-[var(--color-text-subtle)] hover:bg-[var(--color-surface-muted)]"
        >
          <ChevronDown className={cn("h-4 w-4 transition-transform", !expanded && "-rotate-90")} />
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="mono-tag rounded bg-[var(--color-surface-muted)] px-1.5 py-0.5 text-[var(--color-text-muted)]">
              {initiative.code}
            </span>
            <p className="truncate text-[13px] font-medium text-[var(--color-text)]">{initiative.title}</p>
          </div>
          <div className="mt-2 flex items-center gap-2.5">
            <Progress value={progress} className="w-40" />
            <span className="text-[11px] font-medium text-[var(--color-text-muted)]">{progress}%</span>
            <span className="text-[11px] text-[var(--color-text-subtle)]">· {taskCount} task</span>
          </div>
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

      {expanded && (
        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} transition={{ duration: 0.15 }} className="px-3 pb-3">
          <TaskGrid initiative={initiative} subteams={subteams} />
        </motion.div>
      )}

      <InitiativeFormDialog
        open={editOpen}
        onOpenChange={setEditOpen}
        initialTitle={initiative.title}
        onSubmit={(title) => updateInitiative(objectiveId, krId, initiative.id, title)}
      />
      <ConfirmDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        title="Hapus initiative?"
        description={`Initiative "${initiative.title}" beserta semua task-nya akan dihapus.`}
        onConfirm={() => deleteInitiative(objectiveId, krId, initiative.id)}
      />
    </div>
  );
}
