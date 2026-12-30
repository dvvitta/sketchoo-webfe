"use client";

import { useEffect, useState } from "react";
import { usePortalAuthGuard } from "@/lib/auth";
import Sidebar from "../dashboard/_components/Sidebar";
import Header from "../dashboard/_components/Header";
import AccountSection from "./_components/AccountSection";
import NotificationSection from "./_components/NotificationSection";
import AppearanceSection from "./_components/AppearanceSection";
import SecuritySection from "./_components/SecuritySection";
import { settingsService } from "@/services/settings.service";
import {
  AppearanceSettings,
  NotificationSettings,
  UserProfile,
} from "./types/settings";

export default function AdminSettingsPage() {
  const { isAuthorized } = usePortalAuthGuard("admin");
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [lang, setLang] = useState<"id" | "en">("id");

  useEffect(() => {
    const syncLang = () => {
      setLang(localStorage.getItem("sketchoo_language") === "en" ? "en" : "id");
    };
    syncLang();
    window.addEventListener("sketchoo-preferences-changed", syncLang);
    return () => window.removeEventListener("sketchoo-preferences-changed", syncLang);
  }, []);
  const [profile, setProfile] = useState<UserProfile>({
    name: "",
    email: "",
    role: "Guru",
  });
  const [notifications, setNotifications] = useState<NotificationSettings>({
    studentActivity: true,
    weeklyReport: true,
    systemInfo: true,
  });
  const [appearance, setAppearance] = useState<AppearanceSettings>({
    language: "id",
    theme: "light",
  });

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [notice, setNotice] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  useEffect(() => {
    let active = true;

    async function init() {
      setIsLoading(true);
      if (typeof window !== "undefined") {
        const savedTheme = localStorage.getItem("sketchoo_theme");
        const savedLang = localStorage.getItem("sketchoo_language");
        if (savedTheme === "dark" || savedTheme === "light" || savedLang === "en" || savedLang === "id") {
          setAppearance((prev) => ({
            language: savedLang === "en" ? "en" : prev.language,
            theme: savedTheme === "dark" ? "dark" : prev.theme,
          }));
          if (savedTheme === "dark") {
            document.documentElement.classList.add("dark");
          }
        }
        const savedName = localStorage.getItem("user_name");
        const savedEmail = localStorage.getItem("user_email");
        const savedRole = localStorage.getItem("user_role");
        const savedAvatar = localStorage.getItem("user_avatar");
        if (savedName || savedEmail || savedRole || savedAvatar) {
          setProfile((prev) => ({
            ...prev,
            name: savedName || prev.name,
            email: savedEmail || prev.email,
            role: savedRole || prev.role,
            avatarUrl: savedAvatar || prev.avatarUrl,
          }));
        }
      }

      try {
        const [remoteProfile, remotePrefs] = await Promise.all([
          settingsService.getProfile(),
          settingsService.getPreferences(),
        ]);

        if (!active) return;
        if (remoteProfile) {
          setProfile((prev) => ({ ...prev, ...remoteProfile }));
        }
        if (remotePrefs?.notifications) {
          setNotifications((prev) => ({
            ...prev,
            ...remotePrefs.notifications,
          }));
        }
        if (remotePrefs?.appearance) {
          setAppearance((prev) => ({ ...prev, ...remotePrefs.appearance }));
        }
      } finally {
        if (active) setIsLoading(false);
      }
    }

    init();
    return () => {
      active = false;
    };
  }, []);

  if (!isAuthorized) {
    return null;
  }

  return (
    <div className="flex min-h-screen bg-[#F8F9FC] relative">
      {/* Sidebar Navigasi Admin Responsif */}
      <Sidebar
        isOpen={isMobileSidebarOpen}
        onClose={() => setIsMobileSidebarOpen(false)}
      />

      {/* Konten Halaman Pengaturan */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto w-full min-w-0">
        <Header onMenuClick={() => setIsMobileSidebarOpen(true)} />

        <div className="space-y-6 max-w-6xl">
          {/* Header Kartu Pengaturan */}
          <div className="bg-gradient-to-r from-[#6342E8] to-[#7C5CFC] rounded-2xl px-6 py-5 flex items-center justify-between gap-4 shadow-md text-white">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur-xs text-white flex items-center justify-center shrink-0 border border-white/20">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.2}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
              <div>
                <h1 className="text-lg sm:text-xl font-extrabold tracking-tight">
                  {lang === "en" ? "Account & System Settings" : "Pengaturan Akun & Sistem"}
                </h1>
                <p className="text-xs sm:text-sm text-indigo-100 mt-0.5">
                  {lang === "en"
                    ? "Manage your profile, notifications, appearance, and account security."
                    : "Kelola profil, notifikasi, tampilan, dan keamanan akun Anda secara langsung."}
                </p>
              </div>
            </div>
            {isLoading && (
              <span className="hidden sm:inline-flex items-center gap-2 text-xs font-semibold bg-white/15 px-3 py-1.5 rounded-full border border-white/20">
                <span className="w-2 h-2 rounded-full bg-white animate-ping" />
                Memuat data...
              </span>
            )}
          </div>

      {/* Grid 2x2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
        <AccountSection
          profile={profile}
          isLoading={isLoading}
          onProfileUpdated={setProfile}
          onNotify={(type, text) => setNotice({ type, text })}
          lang={lang}
        />

        <NotificationSection
          value={notifications}
          onChange={setNotifications}
          onSavingChange={setIsSaving}
          onNotify={(type, text) => setNotice({ type, text })}
          lang={lang}
        />

        <AppearanceSection
          value={appearance}
          onChange={setAppearance}
          onSavingChange={setIsSaving}
          onNotify={(type, text) => setNotice({ type, text })}
        />

        <SecuritySection
          onNotify={(type, text) => setNotice({ type, text })}
          lang={lang}
        />
      </div>
        </div>
      </main>
    </div>
  );
}