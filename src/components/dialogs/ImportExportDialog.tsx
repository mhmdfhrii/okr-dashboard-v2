import { useRef, useState } from "react";
import { Upload, Download, FileSpreadsheet, RotateCcw } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/common/ConfirmDialog";

interface Props {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  onImportJson: (data: unknown) => void;
  onExportJson: () => void;
  onImportExcel: (file: File) => void;
  onReset: () => void;
  fileNameHint: string;
}

export function ImportExportDialog({ open, onOpenChange, onImportJson, onExportJson, onImportExcel, onReset, fileNameHint }: Props) {
  const jsonInputRef = useRef<HTMLInputElement>(null);
  const excelInputRef = useRef<HTMLInputElement>(null);
  const [resetOpen, setResetOpen] = useState(false);

  const handleJsonFile = async (file: File) => {
    const text = await file.text();
    try {
      onImportJson(JSON.parse(text));
      onOpenChange(false);
    } catch {
      alert("File JSON tidak valid.");
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Import / Export — {fileNameHint}</DialogTitle>
          <DialogDescription>Semua aksi berlaku untuk workspace quarter yang sedang aktif.</DialogDescription>
        </DialogHeader>

        <div className="space-y-2">
          <Button variant="secondary" className="w-full justify-start" onClick={() => jsonInputRef.current?.click()}>
            <Upload className="h-4 w-4" /> Import JSON
          </Button>
          <input ref={jsonInputRef} type="file" accept=".json" hidden onChange={(e) => e.target.files?.[0] && handleJsonFile(e.target.files[0])} />

          <Button variant="secondary" className="w-full justify-start" onClick={onExportJson}>
            <Download className="h-4 w-4" /> Export JSON
          </Button>

          <Button variant="secondary" className="w-full justify-start" onClick={() => excelInputRef.current?.click()}>
            <FileSpreadsheet className="h-4 w-4" /> Tarik dari Excel
          </Button>
          <input
            ref={excelInputRef}
            type="file"
            accept=".xlsx,.xls,.csv"
            hidden
            onChange={(e) => {
              if (e.target.files?.[0]) {
                onImportExcel(e.target.files[0]);
                onOpenChange(false);
              }
            }}
          />

          <Button variant="destructive" className="w-full justify-start" onClick={() => setResetOpen(true)}>
            <RotateCcw className="h-4 w-4" /> Reset Workspace
          </Button>
        </div>
      </DialogContent>

      <ConfirmDialog
        open={resetOpen}
        onOpenChange={setResetOpen}
        title="Reset workspace ini?"
        description="Semua Objective, KR, Initiative, dan Task pada quarter aktif akan dikosongkan. Tindakan ini tidak bisa dibatalkan."
        confirmLabel="Reset"
        onConfirm={() => {
          onReset();
          onOpenChange(false);
        }}
      />
    </Dialog>
  );
}
