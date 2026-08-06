import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PrintHeader, type PrintModule } from "@/components/slide/PrintHeader";
import { OkrPrintReport } from "@/components/slide/OkrPrintReport";
import { StandarisasiPrintReport } from "@/components/slide/StandarisasiPrintReport";
import { useOkrStore } from "@/store/okrStore";
import { useStandarisasiStore } from "@/store/standarisasiStore";
import { useUiStore } from "@/store/uiStore";
import { useWorkspaceSync } from "@/hooks/useWorkspaceSync";

export function SlideModePage() {
  useWorkspaceSync();
  const navigate = useNavigate();
  const [module, setModule] = useState<PrintModule>("okr");

  const okrWorkspace = useOkrStore((s) => s.workspace);
  const stdWorkspace = useStandarisasiStore((s) => s.workspace);
  const selectedObjectiveId = useUiStore((s) => s.selectedObjectiveId);

  const selectedObjective =
    okrWorkspace.objectives.find((o) => o.id === selectedObjectiveId) || okrWorkspace.objectives[0];

  return (
    <div className="fixed inset-0 z-40 flex flex-col bg-[var(--color-canvas)]">
      <PrintHeader
        module={module}
        onModuleChange={setModule}
        chapter={module === "okr" ? okrWorkspace.meta.chapter : stdWorkspace.meta.chapter}
        onBackToEdit={() => navigate(module === "okr" ? "/okr" : "/standarisasi")}
        onSavePdf={() => window.print()}
      />
      <div className="min-h-0 flex-1 overflow-y-auto py-6">
        {module === "okr" ? (
          <OkrPrintReport workspace={okrWorkspace} objective={selectedObjective} />
        ) : (
          <StandarisasiPrintReport workspace={stdWorkspace} />
        )}
      </div>
    </div>
  );
}
