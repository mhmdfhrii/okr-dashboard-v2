# AIX Chapter Dashboard (OKR & Standarisasi)

Enterprise internal dashboard rewrite — React 19 + TypeScript + Vite + Tailwind v4 + shadcn/ui-style primitives + Zustand.

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:5173`.

## Build & Deploy ke Vercel

```bash
npm run build
```

Lalu deploy folder ini via Vercel CLI (`vercel deploy`) atau hubungkan repo ke Vercel dashboard — tidak perlu konfigurasi tambahan, Vercel otomatis mendeteksi Vite.

## Catatan penting

- **Progress selalu derived**, tidak pernah diinput manual — lihat `src/utils/progress.ts`.
- **Quarter + Year = workspace terpisah**, bukan filter — lihat `src/utils/storage.ts` (`okr-{year}-{quarter}`, `std-{year}-{quarter}`).
- **Task berbentuk row**, Data & Design tampil side-by-side via CSS Grid (bukan Tabs) — lihat `src/components/okr/task/TaskGrid.tsx`.
- **Checkbox = source of truth** status Done/On Progress; status Hold hanya via dropdown — lihat `src/components/okr/task/TaskRow.tsx`.
- **Paste dari Sheet / Tarik dari Excel** memakai parser & apply-logic yang sama — lihat `src/utils/pasteParser.ts` dan `src/utils/applyPaste.ts`.
- **Slide Mode** — setiap KR jadi satu slide, fullscreen, tombol "Save as PDF" memicu `window.print()` dengan stylesheet landscape 16:9 di `src/styles/globals.css`.

## Struktur folder

Mengikuti struktur modular yang diminta: `components/{common,layout,dashboard,okr,standard,charts,forms,dialogs,slide,ui}`, `store/`, `hooks/`, `pages/`, `types/`, `utils/`, `constants/`, `lib/`.

## Diketahui perlu verifikasi setelah `npm install`

Kode ini ditulis lengkap tetapi **belum dijalankan/di-build** di lingkungan pembuatannya (sandbox tanpa akses internet). Setelah `npm install`, jalankan `npm run dev` dan `npm run build` — kemungkinan besar berjalan mulus, tapi jika ada error TypeScript minor (mis. tipe generic pada `Record<string, Task[]>`), perbaikannya biasanya cukup satu baris.
