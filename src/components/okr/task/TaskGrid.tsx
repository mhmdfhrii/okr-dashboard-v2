import { useState } from "react";
import { Plus } from "lucide-react";
import { TaskRow } from "./TaskRow";
import { TaskFormDialog } from "./TaskFormDialog";
import { ConfirmDialog } from "@/components/common/ConfirmDialog";
import { Button } from "@/components/ui/button";
import { useOkrStore } from "@/store/okrStore";
import type { Initiative, Task, TaskStatus } from "@/types/okr";

interface Props {
  initiative: Initiative;
  subteams: { id: string; label: string }[];
}

/**
 * Data & Design side-by-side. CSS Grid, no Tabs.
 * Desktop: 2 columns. Tablet: 2 columns. Mobile: 1 column.
 */
export function TaskGrid({ initiative, subteams }: Props) {
  const addTask = useOkrStore((s) => s.addTask);
  const updateTask = useOkrStore((s) => s.updateTask);
  const deleteTask = useOkrStore((s) => s.deleteTask);
  const toggleTaskDone = useOkrStore((s) => s.toggleTaskDone);
  const setTaskStatus = useOkrStore((s) => s.setTaskStatus);

  const [formState, setFormState] = useState<{ team: string; task?: Task } | null>(null);
  const [deleteState, setDeleteState] = useState<{ team: string; task: Task } | null>(null);

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {subteams.map((team) => {
        const tasks = initiative.tasks[team.id] || [];
        return (
          <div key={team.id} className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-[var(--color-text-subtle)]">
                {team.label}
              </span>
              <Button size="sm" variant="ghost" onClick={() => setFormState({ team: team.id })}>
                <Plus className="h-3.5 w-3.5" /> Task
              </Button>
            </div>

            {tasks.length === 0 ? (
              <p className="py-4 text-center text-[12px] text-[var(--color-text-subtle)]">Belum ada task.</p>
            ) : (
              <div className="space-y-0.5">
                {tasks.map((task) => (
                  <TaskRow
                    key={task.id}
                    task={task}
                    onToggleDone={() => toggleTaskDone(initiative.id, team.id, task.id)}
                    onSetStatus={(status: TaskStatus) => setTaskStatus(initiative.id, team.id, task.id, status)}
                    onEdit={() => setFormState({ team: team.id, task })}
                    onDelete={() => setDeleteState({ team: team.id, task })}
                  />
                ))}
              </div>
            )}
          </div>
        );
      })}

      <TaskFormDialog
        open={!!formState}
        onOpenChange={(v) => !v && setFormState(null)}
        initial={formState?.task}
        onSubmit={(values) => {
          if (!formState) return;
          if (formState.task) {
            updateTask(initiative.id, formState.team, formState.task.id, values);
          } else {
            addTask(initiative.id, formState.team, values);
          }
        }}
      />

      <ConfirmDialog
        open={!!deleteState}
        onOpenChange={(v) => !v && setDeleteState(null)}
        title="Hapus task?"
        description={`Task "${deleteState?.task.text}" akan dihapus permanen.`}
        onConfirm={() => deleteState && deleteTask(initiative.id, deleteState.team, deleteState.task.id)}
      />
    </div>
  );
}
