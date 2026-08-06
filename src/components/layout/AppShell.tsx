import { Outlet } from "react-router-dom";
import { Sidebar } from "./sidebar/Sidebar";
import { Topbar } from "./topbar/Topbar";
import { useWorkspaceSync } from "@/hooks/useWorkspaceSync";

export function AppShell() {
  useWorkspaceSync();
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[var(--color-canvas)]">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar />
        <main className="min-h-0 flex-1 overflow-y-auto px-6 py-5">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
