import { Routes, Route } from "react-router-dom";
import { AppShell } from "@/components/layout/AppShell";
import { DashboardPage } from "@/pages/DashboardPage";
import { OkrPage } from "@/pages/OkrPage";
import { StandarisasiPage } from "@/pages/StandarisasiPage";
import { SlideModePage } from "@/pages/SlideModePage";
import { SettingsPage } from "@/pages/SettingsPage";

export default function App() {
  return (
    <Routes>
      <Route path="/slide" element={<SlideModePage />} />
      <Route element={<AppShell />}>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/okr" element={<OkrPage />} />
        <Route path="/standarisasi" element={<StandarisasiPage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Route>
    </Routes>
  );
}
