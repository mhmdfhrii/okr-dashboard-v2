/**
 * "Tarik dari Excel" — same detection/apply logic as paste-from-sheet,
 * only the input source differs (a workbook file instead of clipboard text).
 */
import * as XLSX from "xlsx";
import { parsePaste } from "./pasteParser";
import type { PasteParseResult } from "@/types/common";

export async function parseExcelFile(file: File): Promise<PasteParseResult> {
  const buffer = await file.arrayBuffer();
  const workbook = XLSX.read(buffer, { type: "array" });
  const sheet = workbook.Sheets[workbook.SheetNames[0]];
  // Convert sheet to the same tab-separated shape parsePaste expects.
  const csv = XLSX.utils.sheet_to_csv(sheet, { FS: "\t" });
  return parsePaste(csv);
}
