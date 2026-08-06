import { NavLink, useLocation } from "react-router-dom";
import { LayoutGrid, Target, ClipboardCheck, Presentation, Settings, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { useUiStore } from "@/store/uiStore";
import { useOkrStore } from "@/store/okrStore";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { to: "/", label: "Dashboard", icon: LayoutGrid, end: true },
  { to: "/okr", label: "OKR", icon: Target },
  { to: "/standarisasi", label: "Standarisasi", icon: ClipboardCheck },
  { to: "/slide", label: "Slide Mode", icon: Presentation },
  { to: "/settings", label: "Settings", icon: Settings },
];

export function Sidebar() {
  const collapsed = useUiStore((s) => s.sidebarCollapsed);
  const toggleSidebar = useUiStore((s) => s.toggleSidebar);
  const chapter = useOkrStore((s) => s.workspace.meta.chapter);
  const location = useLocation();

  const activeLabel = NAV_ITEMS.find((item) => (item.end ? location.pathname === item.to : location.pathname.startsWith(item.to)))?.label ?? "Dashboard";

  return (
    <aside
      className={cn(
        "flex h-full shrink-0 flex-col border-r border-[var(--color-rail-border)] bg-[var(--color-rail)] transition-[width] duration-200",
        collapsed ? "w-[64px]" : "w-[228px]"
      )}
    >
      <div className="flex h-14 flex-col justify-center border-b border-[var(--color-rail-border)] px-4">
        {!collapsed ? (
          <>
            <p className="truncate text-[13px] font-semibold leading-tight text-white">{activeLabel} · Weekly</p>
            <p className="mono-tag truncate text-[var(--color-rail-text-muted)]">{chapter.toUpperCase()}</p>
          </>
        ) : (
          <p className="text-center text-[11px] font-semibold text-white">{activeLabel.slice(0, 2).toUpperCase()}</p>
        )}
      </div>

      <nav className="flex-1 space-y-0.5 px-2.5 py-3">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-2.5 rounded-[var(--radius-sm)] px-2.5 py-2 text-[13px] font-medium transition-colors",
                isActive
                  ? "bg-[var(--color-rail-muted)] text-white"
                  : "text-[var(--color-rail-text-muted)] hover:bg-[var(--color-rail-muted)] hover:text-[var(--color-rail-text)]"
              )
            }
          >
            <item.icon className="h-[17px] w-[17px] shrink-0" />
            {!collapsed && <span className="truncate">{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-[var(--color-rail-border)] p-2.5">
        <button
          onClick={toggleSidebar}
          className="flex w-full items-center gap-2.5 rounded-[var(--radius-sm)] px-2.5 py-2 text-[13px] text-[var(--color-rail-text-muted)] hover:bg-[var(--color-rail-muted)] hover:text-[var(--color-rail-text)]"
        >
          {collapsed ? <PanelLeftOpen className="h-[17px] w-[17px]" /> : <PanelLeftClose className="h-[17px] w-[17px]" />}
          {!collapsed && <span>Collapse</span>}
        </button>
      </div>
    </aside>
  );
}
