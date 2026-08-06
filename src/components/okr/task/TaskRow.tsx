import { useState } from "react";
import { MoreHorizontal, Pencil, Trash2, User, CalendarDays } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { StatusChip } from "@/components/common/StatusChip";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import { formatDate } from "@/utils/date";
import { TASK_STATUSES, type Task, type TaskStatus } from "@/types/okr";

interface Props {
  task: Task;
  onToggleDone: () => void;
  onSetStatus: (status: TaskStatus) => void;
  onEdit: () => void;
  onDelete: () => void;
}

export function TaskRow({ task, onToggleDone, onSetStatus, onEdit, onDelete }: Props) {
  const [hover, setHover] = useState(false);

  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="group flex items-start gap-2.5 rounded-[var(--radius-sm)] border border-transparent px-2 py-2 hover:border-[var(--color-border)] hover:bg-[var(--color-surface-muted)]/60"
    >
      <Checkbox checked={task.status === "Done"} onCheckedChange={onToggleDone} className="mt-0.5" />

      <div className="min-w-0 flex-1">
        <p className={`text-[13px] leading-snug ${task.status === "Done" ? "text-[var(--color-text-subtle)] line-through" : "text-[var(--color-text)]"}`}>
          {task.text}
        </p>
        {task.detail && <p className="mt-0.5 text-[12px] text-[var(--color-text-muted)]">{task.detail}</p>}
        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button><StatusChip status={task.status} /></button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuLabel>Ubah status</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {TASK_STATUSES.map((s) => (
                <DropdownMenuItem key={s} onSelect={() => onSetStatus(s)}>
                  {s}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {task.pic && (
            <span className="flex items-center gap-1 text-[11px] text-[var(--color-text-subtle)]">
              <User className="h-3 w-3" /> {task.pic}
            </span>
          )}
          {task.dueDate && (
            <span className="flex items-center gap-1 text-[11px] text-[var(--color-text-subtle)]">
              <CalendarDays className="h-3 w-3" /> {formatDate(task.dueDate)}
            </span>
          )}
        </div>
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            className={`shrink-0 rounded-[var(--radius-sm)] p-1 text-[var(--color-text-subtle)] hover:bg-[var(--color-surface)] hover:text-[var(--color-text)] ${hover ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}
          >
            <MoreHorizontal className="h-4 w-4" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onSelect={onEdit}><Pencil className="h-3.5 w-3.5" /> Edit</DropdownMenuItem>
          <DropdownMenuItem onSelect={onDelete} className="text-red-600"><Trash2 className="h-3.5 w-3.5" /> Hapus</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
