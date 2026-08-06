import { Info } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useSettingsStore } from "@/store/settingsStore";
import { QUARTERS } from "@/types/common";

const YEARS = Array.from({ length: 6 }, (_, i) => 2024 + i);

export function SettingsPage() {
  const { quarter, year, weekLabel, setQuarter, setYear, setWeekLabel } = useSettingsStore();

  return (
    <div className="max-w-xl space-y-6">
      <div>
        <h1 className="text-[17px] font-semibold text-[var(--color-text)]">Settings</h1>
        <p className="text-[12.5px] text-[var(--color-text-muted)]">Kelola workspace aktif dan preferensi tampilan.</p>
      </div>

      <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
        <p className="mb-3 text-[12px] font-semibold uppercase tracking-wide text-[var(--color-text-subtle)]">Workspace Aktif</p>
        <div className="grid grid-cols-3 gap-3">
          <div className="space-y-1.5">
            <Label>Quarter</Label>
            <Select value={quarter} onValueChange={(v) => setQuarter(v as typeof quarter)}>
              <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
              <SelectContent>{QUARTERS.map((q) => <SelectItem key={q} value={q}>{q}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label>Year</Label>
            <Select value={String(year)} onValueChange={(v) => setYear(Number(v))}>
              <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
              <SelectContent>{YEARS.map((y) => <SelectItem key={y} value={String(y)}>{y}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label>Week Label</Label>
            <Input value={weekLabel} onChange={(e) => setWeekLabel(e.target.value)} placeholder="cth. W3" />
          </div>
        </div>

        <div className="mt-4 flex items-start gap-2 rounded-[var(--radius-md)] bg-[var(--color-accent-soft)] p-3 text-[12px] text-[var(--color-accent)]">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          <p>
            Quarter dan Year adalah workspace terpisah, bukan filter — data OKR dan Standarisasi disimpan per kombinasi
            quarter+year (mis. <code className="mono-tag">okr-{year}-{quarter}</code>). Pindah ke kombinasi baru akan
            menampilkan workspace kosong sampai Anda mulai mengisi data.
          </p>
        </div>
      </div>
    </div>
  );
}
