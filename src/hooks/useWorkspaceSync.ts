import { useEffect } from "react";
import { useSettingsStore } from "@/store/settingsStore";
import { useOkrStore } from "@/store/okrStore";
import { useStandarisasiStore } from "@/store/standarisasiStore";

/**
 * Central hook: whenever quarter/year changes, both OKR and Standarisasi
 * stores reload their respective workspace (quarter = workspace, not filter).
 */
export function useWorkspaceSync() {
  const quarter = useSettingsStore((s) => s.quarter);
  const year = useSettingsStore((s) => s.year);
  const loadOkr = useOkrStore((s) => s.loadWorkspace);
  const loadStd = useStandarisasiStore((s) => s.loadWorkspace);

  useEffect(() => {
    loadOkr(year, quarter);
    loadStd(year, quarter);
  }, [year, quarter, loadOkr, loadStd]);
}
