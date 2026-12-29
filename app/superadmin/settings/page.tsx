"use client";

import { useState } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import { usePortalAuthGuard } from "@/lib/auth";
import SuperAdminSidebar from "../dashboard/_components/SuperAdminSidebar";
import PlatformInfoCard, {
  PlatformInfoData,
} from "./_components/PlatformInfoCard";
import GeneralSettingsCard, {
  GeneralSettingsData,
} from "./_components/GeneralSettingsCard";
import LearningSettingsCard, {
  LearningSettingsData,
} from "./_components/LearningSettingsCard";
import FeatureSettingsCard, {
  FeatureTogglesData,
} from "./_components/FeatureSettingsCard";
import ContentManagementCard from "./_components/ContentManagementCard";
import SecuritySettingsCard from "./_components/SecuritySettingsCard";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export default function SuperAdminSettingsPage() {
  const { isAuthorized } = usePortalAuthGuard("superadmin");
  const [platformInfo, setPlatformInfo] = useState<PlatformInfoData>({
    appName: "SKETCHOO",
    description:
      "Platform pembelajaran interaktif untuk anak-anak agar belajar lebih menyenangkan!",
    appVersion: "v1.0.0",
    backendVersion: "v2.0.0",
    releaseDate: "28 Apr 2025",
  });

  const [generalSettings, setGeneralSettings] = useState<GeneralSettingsData>({
    language: "Bahasa Indonesia",
    timezone: "Asia/Jakarta (GMT+7)",
    maintenanceMode: false,
    systemNotifications: true,
  });

  const [learningSettings, setLearningSettings] =
    useState<LearningSettingsData>({
      sessionDuration: "15 menit",
      challengeLimit: "3 kali",
      basePoints: 10,
      aiFeatureEnabled: true,
    });

  const [featureToggles, setFeatureToggles] = useState<FeatureTogglesData>({
    sketchChallenge: true,
    jelajahCilik: true,
    sketchToStory: true,
    leaderboard: true,
  });

  const [lastUpdated, setLastUpdated] = useState("28 Apr 2025, 14:32");
  const [savedToast, setSavedToast] = useState(false);

  const handleSaveAllChanges = () => {
    const now = new Date();
    const formatted = now.toLocaleString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
    setLastUpdated(formatted);
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 3000);
  };

  if (!isAuthorized) {
    return null;
  }

  return (
    <div className={`flex min-h-screen bg-[#F5F3FF] ${jakarta.className}`}>
      {/* Sidebar Kiri */}
      <SuperAdminSidebar />

      {/* Konten Utama */}
      <main className="flex-1 p-6 sm:p-8 overflow-y-auto">
        {/* Top Bar: Judul Pengaturan Sistem (Kiri) & Rentang Tanggal + Notif + Avatar (Kanan) */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-[#1E1B4B]">
              Pengaturan Sistem
            </h1>
            <p className="text-xs sm:text-sm font-medium text-slate-500 mt-0.5">
              Kelola pengaturan aplikasi SKETCHOO sesuai kebutuhan platform
            </p>
          </div>

          <div className="flex items-center gap-3 self-start md:self-center">
            <div className="bg-white/95 border border-slate-200/80 rounded-full px-4 py-2 text-xs font-bold text-[#4C3D99] flex items-center gap-2 shadow-2xs">
              <span className="text-[#6B4DF6]">📅</span>
              <span>Sen, 28 Apr 2025 - Sen, 5 Mei 2025</span>
              <span className="text-slate-400">⌄</span>
            </div>

            <button
              type="button"
              aria-label="Notifikasi"
              className="w-9 h-9 rounded-full bg-white border border-slate-200/80 flex items-center justify-center text-[#4C3D99] hover:bg-slate-50 shadow-2xs cursor-pointer"
            >
              🔔
            </button>

            <div className="w-9 h-9 rounded-full bg-[#6B4DF6] text-white font-extrabold text-xs flex items-center justify-center shadow-xs">
              S
            </div>
          </div>
        </header>

        {/* Grid Pengaturan 2 Kolom */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Baris 1 */}
          <PlatformInfoCard info={platformInfo} onChange={setPlatformInfo} />
          <GeneralSettingsCard
            settings={generalSettings}
            onChange={setGeneralSettings}
          />

          {/* Baris 2 */}
          <LearningSettingsCard
            settings={learningSettings}
            onChange={setLearningSettings}
          />
          <FeatureSettingsCard
            features={featureToggles}
            onChange={setFeatureToggles}
          />

          {/* Baris 3 */}
          <ContentManagementCard />
          <SecuritySettingsCard />
        </div>

        {/* Footer Bawah: Info Terakhir Diperbarui & Tombol Simpan Semua Perubahan */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
            <span className="text-emerald-500">✔</span>
            <span>Pengaturan terakhir diperbarui: {lastUpdated}</span>
            {savedToast && (
              <span className="ml-2 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[11px] font-bold">
                Tersimpan
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleSaveAllChanges}
            className="bg-gradient-to-r from-[#6B4DF6] to-[#7E57FA] hover:from-[#5A38F5] hover:to-[#7046FA] text-white text-xs sm:text-sm font-bold px-6 py-3 rounded-xl flex items-center justify-center gap-2 shadow-md shadow-indigo-300/40 transition-all hover:scale-[1.01] active:scale-95 cursor-pointer self-start sm:self-auto"
          >
            <span>💾</span>
            <span>Simpan Semua Perubahan</span>
          </button>
        </div>
      </main>
    </div>
  );
}