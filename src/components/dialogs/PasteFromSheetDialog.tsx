import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { parsePaste, PASTE_HINT_OKR } from "@/utils/pasteParser";
import type { PasteParseResult } from "@/types/common";

interface Props {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  onApply: (parsed: PasteParseResult) => { taskGroups: number; taskCount: number };
}

export function PasteFromSheetDialog({ open, onOpenChange, onApply }: Props) {
  const [text, setText] = useState("");
  const [summary, setSummary] = useState<string | null>(null);
  const [parsed, setParsed] = useState<PasteParseResult | null>(null);

  const handleChange = (value: string) => {
    setText(value);
    if (!value.trim()) {
      setSummary(null);
      setParsed(null);
      return;
    }
    const result = parsePaste(value);
    setParsed(result);
    setSummary(`Terdeteksi ${result.tasks.length} baris task, ${result.pcts.length} baris persentase.`);
  };

  return (
    <Dialog open={open} onOpenChange={(v) => { onOpenChange(v); if (!v) { setText(""); setSummary(null); setParsed(null); } }}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>Paste dari Sheet</DialogTitle>
          <DialogDescription>{PASTE_HINT_OKR}</DialogDescription>
        </DialogHeader>
        <Textarea value={text} onChange={(e) => handleChange(e.target.value)} rows={10} placeholder="Tempel data di sini (Ctrl/Cmd+V)..." className="font-mono text-[12px]" />
        {summary && <p className="mt-2 text-[12px] text-[var(--color-text-muted)]">{summary}</p>}
        <DialogFooter>
          <Button variant="secondary" onClick={() => onOpenChange(false)}>Batal</Button>
          <Button
            disabled={!parsed || parsed.tasks.length === 0}
            onClick={() => {
              if (parsed) onApply(parsed);
              onOpenChange(false);
            }}
          >
            Terapkan
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
