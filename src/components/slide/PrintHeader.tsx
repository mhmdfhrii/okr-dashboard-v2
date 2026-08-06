import { Download, ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

export type PrintModule = "okr" | "standarisasi";

interface Props {
  module: PrintModule;
  onModuleChange: (m: PrintModule) => void;
  chapter: string;
  onBackToEdit: () => void;
  onSavePdf: () => void;
}

/**
 * Slide/Print mode header — deliberately text-only, no logo mark, matching
 * the legacy reference: "{Module} · Weekly" / "CHAPTER {name}" on the left,
 * an OKR/Standarisasi segmented toggle, then edit/export actions.
 */
export function PrintHeader({ module, onModuleChange, chapter, onBackToEdit, onSavePdf }: Props) {
  const moduleLabel = module === "okr" ? "OKR" : "Standarisasi";

  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-surface)] px-6 print:hidden">
      <div>
        <p className="text-[15px] font-semibold leading-tight text-[var(--color-text)]">{moduleLabel} · Weekly</p>
        <p className="mono-tag text-[var(--color-text-subtle)]">{chapter.toUpperCase()}</p>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface-muted)] p-0.5">
          {(["okr", "standarisasi"] as PrintModule[]).map((m) => (
            <button
              key={m}
              onClick={() => onModuleChange(m)}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-[12.5px] font-medium capitalize transition-colors",
                module === m ? "bg-[var(--color-surface)] text-[var(--color-text)] shadow-[var(--shadow-soft)]" : "text-[var(--color-text-subtle)] hover:text-[var(--color-text-muted)]"
              )}
            >
              {m === "okr" ? "OKR" : "Standarisasi"}
            </button>
          ))}
        </div>

        <button
          onClick={onBackToEdit}
          className="flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-3.5 py-2 text-[13px] font-medium text-[var(--color-text)] hover:bg-[var(--color-surface-muted)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Kembali edit
        </button>

        <button
          onClick={onSavePdf}
          className="flex items-center gap-1.5 rounded-[var(--radius-sm)] bg-[var(--color-accent)] px-3.5 py-2 text-[13px] font-medium text-white hover:bg-[var(--color-accent-hover)]"
        >
          <Download className="h-3.5 w-3.5" /> Save as PDF (16:9)
        </button>
      </div>
    </header>
  );
}
