import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { Metric } from "@/types/standarisasi";

interface Props {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  initial?: Metric;
  onSubmit: (m: Omit<Metric, "id" | "history">) => void;
}

const FORMATS: { value: NonNullable<Metric["format"]>; label: string }[] = [
  { value: "percent", label: "Persen (48%)" },
  { value: "number", label: "Angka (65,6)" },
  { value: "fraction", label: "Pecahan (0/14)" },
];

export function MetricFormDialog({ open, onOpenChange, initial, onSubmit }: Props) {
  const [name, setName] = useState(initial?.name ?? "");
  const [category, setCategory] = useState(initial?.category ?? "");
  const [format, setFormat] = useState<NonNullable<Metric["format"]>>(initial?.format ?? "percent");
  const [baseline, setBaseline] = useState(String(initial?.baseline ?? 0));
  const [target, setTarget] = useState(String(initial?.target ?? 100));
  const [current, setCurrent] = useState(String(initial?.current ?? 0));
  const [unit, setUnit] = useState(initial?.unit ?? "%");

  useEffect(() => {
    if (open) {
      setName(initial?.name ?? "");
      setCategory(initial?.category ?? "");
      setFormat(initial?.format ?? "percent");
      setBaseline(String(initial?.baseline ?? 0));
      setTarget(String(initial?.target ?? 100));
      setCurrent(String(initial?.current ?? 0));
      setUnit(initial?.unit ?? "%");
    }
  }, [open, initial]);

  const reset = () => {
    setName(""); setCategory(""); setFormat("percent");
    setBaseline("0"); setTarget("100"); setCurrent("0"); setUnit("%");
  };

  return (
    <Dialog open={open} onOpenChange={(v) => { onOpenChange(v); if (!v && !initial) reset(); }}>
      <DialogContent>
        <DialogHeader><DialogTitle>{initial ? "Edit Metric" : "Metric Baru"}</DialogTitle></DialogHeader>
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1.5"><Label>Nama Metric</Label><Input value={name} onChange={(e) => setName(e.target.value)} autoFocus /></div>
            <div className="space-y-1.5"><Label>Kategori (opsional)</Label><Input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="cth. Design" /></div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="space-y-1.5"><Label>Baseline</Label><Input type="number" value={baseline} onChange={(e) => setBaseline(e.target.value)} /></div>
            <div className="space-y-1.5"><Label>Current</Label><Input type="number" value={current} onChange={(e) => setCurrent(e.target.value)} /></div>
            <div className="space-y-1.5"><Label>Target</Label><Input type="number" value={target} onChange={(e) => setTarget(e.target.value)} /></div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1.5"><Label>Unit (opsional)</Label><Input value={unit} onChange={(e) => setUnit(e.target.value)} /></div>
            <div className="space-y-1.5">
              <Label>Format tampilan</Label>
              <Select value={format} onValueChange={(v) => setFormat(v as typeof format)}>
                <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
                <SelectContent>{FORMATS.map((f) => <SelectItem key={f.value} value={f.value}>{f.label}</SelectItem>)}</SelectContent>
              </Select>
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button variant="secondary" onClick={() => onOpenChange(false)}>Batal</Button>
          <Button
            disabled={!name.trim()}
            onClick={() => {
              onSubmit({
                name: name.trim(),
                category: category.trim() || undefined,
                format,
                baseline: Number(baseline),
                target: Number(target),
                current: Number(current),
                unit: unit.trim() || undefined,
              });
              onOpenChange(false);
              reset();
            }}
          >
            Simpan
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
