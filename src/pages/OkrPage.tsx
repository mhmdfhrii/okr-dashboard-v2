import { useEffect, useState } from "react";
import { Plus, Upload, ClipboardPaste } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/common/EmptyState";
import { ObjectiveSidebarList } from "@/components/okr/objective/ObjectiveSidebarList";
import { ObjectiveFormDialog } from "@/components/okr/objective/ObjectiveFormDialog";
import { KrFormDialog } from "@/components/okr/kr/KrFormDialog";
import { KrPanel } from "@/components/okr/kr/KrPanel";
import { ImportExportDialog } from "@/components/dialogs/ImportExportDialog";
import { PasteFromSheetDialog } from "@/components/dialogs/PasteFromSheetDialog";
import { ConfirmDialog } from "@/components/common/ConfirmDialog";
import { useOkrStore } from "@/store/okrStore";
import { useUiStore } from "@/store/uiStore";
import { objectiveProgress } from "@/utils/progress";
import { parseExcelFile } from "@/utils/excelParser";
import { Target } from "lucide-react";
import type { Objective } from "@/types/okr";

export function OkrPage() {
  const workspace = useOkrStore((s) => s.workspace);
  const addObjective = useOkrStore((s) => s.addObjective);
  const updateObjective = useOkrStore((s) => s.updateObjective);
  const deleteObjective = useOkrStore((s) => s.deleteObjective);
  const addKr = useOkrStore((s) => s.addKr);
  const importJson = useOkrStore((s) => s.importJson);
  const applyPaste = useOkrStore((s) => s.applyPaste);
  const resetWorkspace = useOkrStore((s) => s.resetWorkspace);
  const { selectedObjectiveId, setSelectedObjectiveId } = useUiStore();

  const [addObjOpen, setAddObjOpen] = useState(false);
  const [editObjTarget, setEditObjTarget] = useState<Objective | null>(null);
  const [deleteObjTarget, setDeleteObjTarget] = useState<Objective | null>(null);
  const [addKrOpen, setAddKrOpen] = useState(false);
  const [importOpen, setImportOpen] = useState(false);
  const [pasteOpen, setPasteOpen] = useState(false);

  useEffect(() => {
    if (!selectedObjectiveId && workspace.objectives.length > 0) {
      setSelectedObjectiveId(workspace.objectives[0].id);
    }
  }, [workspace.objectives, selectedObjectiveId, setSelectedObjectiveId]);

  const selectedObjective = workspace.objectives.find((o) => o.id === selectedObjectiveId) || workspace.objectives[0];

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(workspace, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `okr-${workspace.meta.period.year}-${workspace.meta.period.quarter}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex h-full flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[17px] font-semibold text-[var(--color-text)]">OKR — {workspace.meta.period.quarter} {workspace.meta.period.year}</h1>
          <p className="text-[12.5px] text-[var(--color-text-muted)]">{workspace.meta.chapter}</p>
        </div>
        <div className="flex items-center gap-2">
          <Button size="sm" variant="secondary" onClick={() => setPasteOpen(true)}>
            <ClipboardPaste className="h-3.5 w-3.5" /> Paste dari Sheet
          </Button>
          <Button size="sm" variant="secondary" onClick={() => setImportOpen(true)}>
            <Upload className="h-3.5 w-3.5" /> Import / Export
          </Button>
        </div>
      </div>

      {workspace.objectives.length === 0 ? (
        <EmptyState
          icon={Target}
          title="Belum ada Objective"
          description="Workspace quarter ini masih kosong. Mulai dengan menambahkan Objective pertama Anda."
          actionLabel="Tambah Objective"
          onAction={() => setAddObjOpen(true)}
        />
      ) : (
        <div className="flex min-h-0 flex-1 gap-4">
          <ObjectiveSidebarList
            objectives={workspace.objectives}
            selectedId={selectedObjective?.id ?? null}
            onSelect={setSelectedObjectiveId}
            onAdd={() => setAddObjOpen(true)}
            onEdit={(o) => setEditObjTarget(o)}
            onDelete={(o) => setDeleteObjTarget(o)}
          />

          <div className="min-w-0 flex-1 space-y-4 overflow-y-auto pr-1">
            {selectedObjective && (
              <>
                <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
                  <p className="text-[14px] font-semibold text-[var(--color-text)]">{selectedObjective.title}</p>
                  <p className="mt-1 text-[12px] text-[var(--color-text-muted)]">
                    Progress objective: {objectiveProgress(selectedObjective)}% · {selectedObjective.krs.length} Key Result
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-semibold uppercase tracking-wide text-[var(--color-text-subtle)]">Key Results</span>
                  <Button size="sm" onClick={() => setAddKrOpen(true)}><Plus className="h-3.5 w-3.5" /> Key Result</Button>
                </div>

                <div className="space-y-3">
                  {selectedObjective.krs.map((kr) => (
                    <KrPanel key={kr.id} objectiveId={selectedObjective.id} kr={kr} subteams={workspace.meta.subteams} />
                  ))}
                  {selectedObjective.krs.length === 0 && (
                    <p className="rounded-[var(--radius-lg)] border border-dashed border-[var(--color-border-strong)] py-8 text-center text-[12.5px] text-[var(--color-text-subtle)]">
                      Belum ada Key Result untuk objective ini.
                    </p>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      )}

      <ObjectiveFormDialog open={addObjOpen} onOpenChange={setAddObjOpen} onSubmit={addObjective} />

      <ObjectiveFormDialog
        open={!!editObjTarget}
        onOpenChange={(v) => !v && setEditObjTarget(null)}
        initialTitle={editObjTarget?.title}
        onSubmit={(title) => editObjTarget && updateObjective(editObjTarget.id, title)}
      />

      <ConfirmDialog
        open={!!deleteObjTarget}
        onOpenChange={(v) => !v && setDeleteObjTarget(null)}
        title="Hapus Objective?"
        description={`Objective "${deleteObjTarget?.title}" beserta seluruh KR, Initiative, dan Task di dalamnya akan dihapus permanen.`}
        onConfirm={() => {
          if (deleteObjTarget) {
            deleteObjective(deleteObjTarget.id);
            if (selectedObjectiveId === deleteObjTarget.id) setSelectedObjectiveId(null);
          }
        }}
      />

      {selectedObjective && (
        <KrFormDialog open={addKrOpen} onOpenChange={setAddKrOpen} onSubmit={(title) => addKr(selectedObjective.id, title)} />
      )}

      <ImportExportDialog
        open={importOpen}
        onOpenChange={setImportOpen}
        fileNameHint={`OKR ${workspace.meta.period.year}-${workspace.meta.period.quarter}`}
        onImportJson={(data) => importJson(data)}
        onExportJson={handleExport}
        onImportExcel={async (file) => {
          const parsed = await parseExcelFile(file);
          applyPaste(parsed);
        }}
        onReset={resetWorkspace}
      />

      <PasteFromSheetDialog open={pasteOpen} onOpenChange={setPasteOpen} onApply={applyPaste} />
    </div>
  );
}
