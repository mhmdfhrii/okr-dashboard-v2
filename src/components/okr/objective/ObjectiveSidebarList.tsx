import { Plus, MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { objectiveProgress } from "@/utils/progress";
import { cn } from "@/lib/utils";
import type { Objective } from "@/types/okr";

interface Props {
  objectives: Objective[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onAdd: () => void;
  onEdit: (objective: Objective) => void;
  onDelete: (objective: Objective) => void;
}

export function ObjectiveSidebarList({ objectives, selectedId, onSelect, onAdd, onEdit, onDelete }: Props) {
  return (
    <div className="w-72 shrink-0 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-3">
      <div className="mb-2 flex items-center justify-between px-1">
        <span className="text-[11px] font-semibold uppercase tracking-wide text-[var(--color-text-subtle)]">Objectives</span>
        <Button size="sm" variant="ghost" onClick={onAdd}><Plus className="h-3.5 w-3.5" /></Button>
      </div>
      <div className="space-y-1">
        {objectives.map((o) => {
          const progress = objectiveProgress(o);
          const active = o.id === selectedId;
          return (
            <div
              key={o.id}
              className={cn(
                "group flex items-start gap-1 rounded-[var(--radius-sm)] px-2.5 py-2 transition-colors",
                active ? "bg-[var(--color-accent-soft)]" : "hover:bg-[var(--color-surface-muted)]"
              )}
            >
              <button onClick={() => onSelect(o.id)} className="min-w-0 flex-1 text-left">
                <p className={cn("line-clamp-2 text-[12.5px] font-medium", active ? "text-[var(--color-accent)]" : "text-[var(--color-text)]")}>
                  {o.title}
                </p>
                <div className="mt-1.5 flex items-center gap-2">
                  <Progress value={progress} className="w-full" />
                  <span className="shrink-0 text-[10.5px] text-[var(--color-text-subtle)]">{progress}%</span>
                </div>
                <span className="mt-1 block text-[10.5px] text-[var(--color-text-subtle)]">{o.krs.length} KR</span>
              </button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="mt-0.5 shrink-0 rounded-[var(--radius-sm)] p-1 text-[var(--color-text-subtle)] opacity-0 hover:bg-[var(--color-surface)] hover:text-[var(--color-text)] group-hover:opacity-100">
                    <MoreHorizontal className="h-3.5 w-3.5" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onSelect={() => onEdit(o)}><Pencil className="h-3.5 w-3.5" /> Edit</DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => onDelete(o)} className="text-red-600"><Trash2 className="h-3.5 w-3.5" /> Hapus</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          );
        })}
        {objectives.length === 0 && (
          <p className="px-1 py-3 text-[12px] text-[var(--color-text-subtle)]">Belum ada objective.</p>
        )}
      </div>
    </div>
  );
}
