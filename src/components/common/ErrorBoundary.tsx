import { Component, type ReactNode } from "react";
import { AlertTriangle } from "lucide-react";

interface Props {
  children: ReactNode;
}

interface State {
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: { componentStack: string }) {
    console.error("Dashboard crashed:", error, info.componentStack);
  }

  render() {
    if (this.state.error) {
      return (
        <div className="flex h-screen w-screen flex-col items-center justify-center gap-4 bg-[var(--color-canvas)] p-6 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-500">
            <AlertTriangle className="h-6 w-6" />
          </div>
          <div>
            <p className="text-[14px] font-semibold text-[var(--color-text)]">Terjadi kesalahan saat menampilkan data</p>
            <p className="mt-1 max-w-md text-[12.5px] text-[var(--color-text-muted)]">
              Kemungkinan data yang di-import tidak sesuai format. Coba muat ulang halaman — data lain tetap aman tersimpan.
            </p>
          </div>
          <pre className="max-w-lg overflow-x-auto rounded-[var(--radius-sm)] bg-[var(--color-surface-muted)] p-3 text-left text-[10.5px] text-[var(--color-text-subtle)]">
            {this.state.error.message}
          </pre>
          <button
            onClick={() => window.location.reload()}
            className="rounded-[var(--radius-sm)] bg-[var(--color-accent)] px-4 py-2 text-[13px] font-medium text-white hover:bg-[var(--color-accent-hover)]"
          >
            Muat Ulang
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
