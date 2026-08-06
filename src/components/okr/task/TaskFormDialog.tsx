import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { Task, TaskStatus } from "@/types/okr";
import { TASK_STATUSES } from "@/types/okr";

interface Props {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  initial?: Partial<Task>;
  onSubmit: (task: { text: string; detail?: string; pic?: string; dueDate?: string; status: TaskStatus }) => void;
}

export function TaskFormDialog({ open, onOpenChange, initial, onSubmit }: Props) {
  const [text, setText] = useState(initial?.text ?? "");
  const [detail, setDetail] = useState(initial?.detail ?? "");
  const [pic, setPic] = useState(initial?.pic ?? "");
  const [dueDate, setDueDate] = useState(initial?.dueDate ?? "");
  const [status, setStatus] = useState<TaskStatus>(initial?.status ?? "On Progress");

  useEffect(() => {
    if (open) {
      setText(initial?.text ?? "");
      setDetail(initial?.detail ?? "");
      setPic(initial?.pic ?? "");
      setDueDate(initial?.dueDate ?? "");
      setStatus(initial?.status ?? "On Progress");
    }
  }, [open, initial]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{initial?.text ? "Edit Task" : "Task Baru"}</DialogTitle>
        </DialogHeader>
        <div className="space-y-3">
          <div className="space-y-1.5">
            <Label>Nama Task</Label>
            <Textarea value={text} onChange={(e) => setText(e.target.value)} rows={2} autoFocus />
          </div>
          <div className="space-y-1.5">
            <Label>Detail (opsional)</Label>
            <Textarea value={detail} onChange={(e) => setDetail(e.target.value)} rows={2} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>PIC</Label>
              <Input value={pic} onChange={(e) => setPic(e.target.value)} placeholder="Nama PIC" />
            </div>
            <div className="space-y-1.5">
              <Label>Due Date</Label>
              <Input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label>Status</Label>
            <Select value={status} onValueChange={(v) => setStatus(v as TaskStatus)}>
              <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
              <SelectContent>
                {TASK_STATUSES.map((s) => (
                  <SelectItem key={s} value={s}>{s}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button variant="secondary" onClick={() => onOpenChange(false)}>Batal</Button>
          <Button
            disabled={!text.trim()}
            onClick={() => {
              onSubmit({ text: text.trim(), detail: detail.trim() || undefined, pic: pic.trim() || undefined, dueDate: dueDate || undefined, status });
              onOpenChange(false);
            }}
          >
            Simpan
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
