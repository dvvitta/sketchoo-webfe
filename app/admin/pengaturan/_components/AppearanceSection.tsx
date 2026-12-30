"use client";

import Image from "next/image";
import { settingsService } from "@/services/settings.service";
import { AppearanceSettings } from "../types/settings";

interface AppearanceSectionProps {
  value: AppearanceSettings;
  onChange: (next: AppearanceSettings) => void;
  onSavingChange: (saving: boolean) => void;
  onNotify: (type: "success" | "error", text: string) => void;
}

export default function AppearanceSection({
  value,
  onChange,
  onSavingChange,
  onNotify,
}: AppearanceSectionProps) {
  const applyAppearance = async (
    updated: AppearanceSettings,
    successText: string
  ) => {
    onChange(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem("sketchoo_theme", updated.theme);
      localStorage.setItem("sketchoo_language", updated.language);
      document.documentElement.classList.toggle("dark", updated.theme === "dark");
      window.dispatchEvent(new Event("sketchoo-preferences-changed"));
    }
    onSavingChange(true);

    try {
      await settingsService.updatePreferences({ appearance: updated });
      onNotify("success", successText);
    } catch {
      onNotify("success", `${successText} (tersimpan di perangkat)`);
    } finally {
      onSavingChange(false);
    }
  };

  const isDark = value.theme === "dark";

  return (
    <section
      className={`rounded-3xl border p-6 shadow-2xs transition-colors ${
        isDark
          ? "bg-[#1E1B2E] border-purple-900/50 text-white"
          : "bg-white border-slate-200/70 text-[#181A2A]"
      }`}
    >
      <div className="flex items-start gap-3 mb-5">
        <span className="w-8 h-8 rounded-xl bg-[#EDE9FE] text-[#7C5CFC] flex items-center justify-center shrink-0 mt-0.5">
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.2}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
            />
          </svg>
        </span>
        <div>
          <h3 className="text-sm font-extrabold">
            {value.language === "en" ? "Appearance Settings" : "Pengaturan Tampilan"}
          </h3>
          <p
            className={`text-xs mt-0.5 ${
              isDark ? "text-purple-200/75" : "text-slate-500"
            }`}
          >
            {value.language === "en"
              ? "Customize the app appearance to your preference."
              : "Atur tampilan aplikasi sesuai preferensi Anda."}
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs sm:text-sm font-bold">
            {value.language === "en" ? "App Language" : "Bahasa Aplikasi"}
          </span>
          <select
            aria-label={value.language === "en" ? "App Language" : "Bahasa Aplikasi"}
            value={value.language}
            onChange={(e) =>
              applyAppearance(
                { ...value, language: e.target.value as "id" | "en" },
                e.target.value === "en"
                  ? "App language saved."
                  : "Bahasa aplikasi berhasil disimpan."
              )
            }
            className="bg-white text-[#181A2A] border border-slate-200 rounded-xl px-3 py-1.5 text-xs font-bold focus:outline-none focus:border-[#7C5CFC] cursor-pointer"
          >
            <option value="id">Bahasa Indonesia</option>
            <option value="en">English</option>
          </select>
        </div>

        <div className="flex items-center justify-between gap-3">
          <span className="text-xs sm:text-sm font-bold">
            {value.language === "en" ? "Display Mode" : "Mode Tampilan"}
          </span>
          <div className="inline-flex items-center bg-[#F3F1FC] p-1 rounded-xl border border-purple-100">
            <button
              type="button"
              onClick={() =>
                applyAppearance(
                  { ...value, theme: "light" },
                  value.language === "en"
                    ? "Light mode saved."
                    : "Mode tampilan Terang berhasil disimpan."
                )
              }
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                value.theme === "light"
                  ? "bg-[#7C5CFC] text-white shadow-2xs"
                  : "text-slate-600 hover:text-[#181A2A]"
              }`}
            >
              {value.language === "en" ? "Light" : "Terang"}
            </button>
            <button
              type="button"
              onClick={() =>
                applyAppearance(
                  { ...value, theme: "dark" },
                  value.language === "en"
                    ? "Dark mode saved."
                    : "Mode tampilan Gelap berhasil disimpan."
                )
              }
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                value.theme === "dark"
                  ? "bg-[#7C5CFC] text-white shadow-2xs"
                  : "text-slate-600 hover:text-[#181A2A]"
              }`}
            >
              {value.language === "en" ? "Dark" : "Gelap"}
            </button>
          </div>
        </div>

        {/* Ilustrasi dari public/sesi-potret.png */}
        <div className="pt-2">
          <div
            className={`w-full h-24 rounded-2xl border flex items-center justify-center overflow-hidden relative ${
              isDark
                ? "bg-[#28243D] border-purple-900/50"
                : "bg-[#FAF8FF] border-purple-100/70"
            }`}
          >
            <Image
              src="/sesi-potret.png"
              alt="Ilustrasi SKETCHOO"
              fill
              sizes="(max-width: 1024px) 100vw, 480px"
              className="object-contain px-4 py-1"
            />
          </div>
        </div>
      </div>
    </section>
  );
}