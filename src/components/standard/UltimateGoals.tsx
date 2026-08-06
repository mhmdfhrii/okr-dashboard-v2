import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useStandarisasiStore } from "@/store/standarisasiStore";
import { goalProgress } from "@/utils/progress";
import type { UltimateGoal } from "@/types/standarisasi";

function GoalCard({ goal }: { goal: UltimateGoal }) {
  const toggleGoalItem = useStandarisasiStore((s) => s.toggleGoalItem);
  const deleteGoalItem = useStandarisasiStore((s) => s.deleteGoalItem);
  const addGoalItem = useStandarisasiStore((s) => s.addGoalItem);
  const deleteGoal = useStandarisasiStore((s) => s.deleteGoal);
  const [newItem, setNewItem] = useState("");
  const progress = goalProgress(goal.items);

  return (
    <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
      <div className="flex items-start justify-between gap-2">
        <p className="text-[13px] font-semibold text-[var(--color-text)]">{goal.title}</p>
        <button onClick={() => deleteGoal(goal.id)} className="text-[var(--color-text-subtle)] hover:text-red-600">
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      </div>
      <div className="mt-2 flex items-center gap-2">
        <Progress value={progress} className="flex-1" />
        <span className="text-[11px] text-[var(--color-text-muted)]">{progress}%</span>
      </div>

      <div className="mt-3 space-y-1.5">
        {goal.items.map((item) => (
          <div key={item.id} className="group flex items-center gap-2">
            <Checkbox checked={item.done} onCheckedChange={() => toggleGoalItem(goal.id, item.id)} />
            <span className={`flex-1 text-[12.5px] ${item.done ? "text-[var(--color-text-subtle)] line-through" : "text-[var(--color-text)]"}`}>
              {item.text}
            </span>
            <button onClick={() => deleteGoalItem(goal.id, item.id)} className="text-[var(--color-text-subtle)] opacity-0 hover:text-red-600 group-hover:opacity-100">
              <Trash2 className="h-3 w-3" />
            </button>
          </div>
        ))}
      </div>

      <div className="mt-3 flex gap-2">
        <Input
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          placeholder="Tambah item checklist..."
          className="h-8 text-[12.5px]"
          onKeyDown={(e) => {
            if (e.key === "Enter" && newItem.trim()) {
              addGoalItem(goal.id, newItem.trim());
              setNewItem("");
            }
          }}
        />
        <Button
          size="sm"
          variant="secondary"
          onClick={() => {
            if (newItem.trim()) {
              addGoalItem(goal.id, newItem.trim());
              setNewItem("");
            }
          }}
        >
          <Plus className="h-3.5 w-3.5" />
        </Button>
      </div>
    </div>
  );
}

export function UltimateGoals({ goals }: { goals: UltimateGoal[] }) {
  const addGoal = useStandarisasiStore((s) => s.addGoal);
  const [newGoal, setNewGoal] = useState("");

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <Input
          value={newGoal}
          onChange={(e) => setNewGoal(e.target.value)}
          placeholder="Judul Ultimate Goal baru..."
          onKeyDown={(e) => {
            if (e.key === "Enter" && newGoal.trim()) {
              addGoal(newGoal.trim());
              setNewGoal("");
            }
          }}
        />
        <Button
          onClick={() => {
            if (newGoal.trim()) {
              addGoal(newGoal.trim());
              setNewGoal("");
            }
          }}
        >
          <Plus className="h-3.5 w-3.5" /> Goal
        </Button>
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {goals.map((g) => (
          <GoalCard key={g.id} goal={g} />
        ))}
      </div>
    </div>
  );
}
