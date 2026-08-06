import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { STD_STATUSES, type StdStatus, type ActivityLogEntry } from "@/types/standarisasi";
import { todayIso } from "@/utils/date";

interface Props {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  initial?: ActivityLogEntry;
  onSubmit: (a: { date: string; metric: string; activity: string; pillar: string; pic: string; status: StdStatus; impact?: string }) => void;
}

export function ActivityFormDialog({ open, onOpenChange, initial, onSubmit }: Props) {
  const [date, setDate] = useState(initial?.date ?? todayIso());
  const [metric, setMetric] = useState(initial?.metric ?? "");
  const [activity, setActivity] = useState(initial?.activity ?? "");
  const [pillar, setPillar] = useState(initial?.pillar ?? "");
  const [pic, setPic] = useState(initial?.pic ?? "");
  const [status, setStatus] = useState<StdStatus>(initial?.status ?? "On Track");
  const [impact, setImpact] = useState(initial?.impact ?? "");

  useEffect(() => {
    if (open) {
      setDate(initial?.date ?? todayIso());
      setMetric(initial?.metric ?? "");
      setActivity(initial?.activity ?? "");
      setPillar(initial?.pillar ?? "");
      setPic(initial?.pic ?? "");
      setStatus(initial?.status ?? "On Track");
      setImpact(initial?.impact ?? "");
    }
  }, [open, initial]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader><DialogTitle>{initial ? "Edit Activity" : "Activity Baru"}</DialogTitle></DialogHeader>
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1.5"><Label>Tanggal</Label><Input type="date" value={date} onChange={(e) => setDate(e.target.value)} /></div>
            <div className="space-y-1.5"><Label>Metric terkait</Label><Input value={metric} onChange={(e) => setMetric(e.target.value)} /></div>
          </div>
          <div className="space-y-1.5"><Label>Aktivitas</Label><Textarea value={activity} onChange={(e) => setActivity(e.target.value)} rows={2} /></div>
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1.5"><Label>Pillar</Label><Input value={pillar} onChange={(e) => setPillar(e.target.value)} /></div>
            <div className="space-y-1.5"><Label>PIC</Label><Input value={pic} onChange={(e) => setPic(e.target.value)} /></div>
          </div>
          <div className="space-y-1.5">
            <Label>Status</Label>
            <Select value={status} onValueChange={(v) => setStatus(v as StdStatus)}>
              <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
              <SelectContent>{STD_STATUSES.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5"><Label>Impact (opsional)</Label><Textarea value={impact} onChange={(e) => setImpact(e.target.value)} rows={2} /></div>
        </div>
        <DialogFooter>
          <Button variant="secondary" onClick={() => onOpenChange(false)}>Batal</Button>
          <Button
            disabled={!activity.trim()}
            onClick={() => {
              onSubmit({ date, metric: metric.trim(), activity: activity.trim(), pillar: pillar.trim(), pic: pic.trim(), status, impact: impact.trim() || undefined });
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
