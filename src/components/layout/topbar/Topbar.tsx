import { Search, Bell } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useSettingsStore } from "@/store/settingsStore";
import { useUiStore } from "@/store/uiStore";
import { QUARTERS } from "@/types/common";

const YEARS = Array.from({ length: 6 }, (_, i) => 2024 + i);

export function Topbar() {
  const { quarter, year, weekLabel, setQuarter, setYear, setWeekLabel } = useSettingsStore();
  const { searchQuery, setSearchQuery } = useUiStore();

  return (
    <header className="flex h-14 shrink-0 items-center gap-3 border-b border-[var(--color-border)] bg-[var(--color-surface)] px-4">
      <div className="relative w-72 max-w-[40%]">
        <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-text-subtle)]" />
        <Input
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Cari objective, KR, initiative..."
          className="pl-8"
        />
      </div>

      <div className="ml-auto flex items-center gap-2">
        <Select value={quarter} onValueChange={(v) => setQuarter(v as typeof quarter)}>
          <SelectTrigger className="w-[84px]"><SelectValue /></SelectTrigger>
          <SelectContent>
            {QUARTERS.map((q) => (
              <SelectItem key={q} value={q}>{q}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={String(year)} onValueChange={(v) => setYear(Number(v))}>
          <SelectTrigger className="w-[92px]"><SelectValue /></SelectTrigger>
          <SelectContent>
            {YEARS.map((y) => (
              <SelectItem key={y} value={String(y)}>{y}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Input
          value={weekLabel}
          onChange={(e) => setWeekLabel(e.target.value)}
          placeholder="Week label"
          className="w-32"
        />

        <button className="relative flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] text-[var(--color-text-muted)] hover:bg-[var(--color-surface-muted)]">
          <Bell className="h-[18px] w-[18px]" />
        </button>

        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-accent-soft)] text-[12px] font-semibold text-[var(--color-accent)]">
          AX
        </div>
      </div>
    </header>
  );
}
