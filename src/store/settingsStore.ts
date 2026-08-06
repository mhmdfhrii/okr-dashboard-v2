import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Quarter } from "@/types/common";
import { CURRENT_YEAR_FALLBACK } from "@/constants";

function currentQuarter(): Quarter {
  const m = new Date().getMonth();
  if (m < 3) return "Q1";
  if (m < 6) return "Q2";
  if (m < 9) return "Q3";
  return "Q4";
}

interface SettingsState {
  quarter: Quarter;
  year: number;
  weekLabel: string;
  setQuarter: (q: Quarter) => void;
  setYear: (y: number) => void;
  setWeekLabel: (w: string) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      quarter: currentQuarter(),
      year: CURRENT_YEAR_FALLBACK,
      weekLabel: "",
      setQuarter: (q) => set({ quarter: q }),
      setYear: (y) => set({ year: y }),
      setWeekLabel: (w) => set({ weekLabel: w }),
    }),
    { name: "dashboard-settings" }
  )
);
