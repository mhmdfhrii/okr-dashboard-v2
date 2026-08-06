import { create } from "zustand";

interface UiState {
  sidebarCollapsed: boolean;
  slideMode: boolean;
  selectedObjectiveId: string | null;
  searchQuery: string;
  toggleSidebar: () => void;
  setSidebarCollapsed: (v: boolean) => void;
  enterSlideMode: () => void;
  exitSlideMode: () => void;
  setSelectedObjectiveId: (id: string | null) => void;
  setSearchQuery: (q: string) => void;
}

export const useUiStore = create<UiState>((set) => ({
  sidebarCollapsed: false,
  slideMode: false,
  selectedObjectiveId: null,
  searchQuery: "",
  toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
  setSidebarCollapsed: (v) => set({ sidebarCollapsed: v }),
  enterSlideMode: () => set({ slideMode: true }),
  exitSlideMode: () => set({ slideMode: false }),
  setSelectedObjectiveId: (id) => set({ selectedObjectiveId: id }),
  setSearchQuery: (q) => set({ searchQuery: q }),
}));
