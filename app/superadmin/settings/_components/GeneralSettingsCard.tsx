"use client";

import { Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export interface GeneralSettingsData {
  language: string;
  timezone: string;
  maintenanceMode: boolean;
  systemNotifications: boolean;
}

interface GeneralSettingsCardProps {
  settings: GeneralSettingsData;
  onChange: (updated: GeneralSettingsData) => void;
}

export default function GeneralSettingsCard({
  settings,
  onChange,
}: GeneralSettingsCardProps) {
  return (
    <div
      className={`bg-white rounded-3xl p-5 sm:p-6 border border-slate-100 shadow-2xs flex flex-col justify-between h-full ${jakarta.className}`}
    >
      {/* Header */}
      <div className="flex items-center gap-2.5 mb-4">
        <span className="w-7 h-7 rounded-lg bg-[#EDE9FE] text-[#6B4DF6] flex items-center justify-center">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 00.12-.61l-1.92-3.32a.488.488 0 00-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 00-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 00-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z" />
          </svg>
        </span>
        <h3 className="text-sm sm:text-base font-extrabold text-[#1E1B4B]">
          Pengaturan Umum
        </h3>
      </div>

      <div className="space-y-4">
        {/* Bahasa Aplikasi */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="text-sky-500 text-sm shrink-0">🌐</span>
            <span className="text-xs font-bold text-slate-700 truncate">
              Bahasa Aplikasi
            </span>
          </div>
          <select
            value={settings.language}
            onChange={(e) =>
              onChange({ ...settings, language: e.target.value })
            }
            className="w-44 px-3 py-2 rounded-xl bg-[#F8F9FD] border border-slate-200/80 text-xs font-bold text-slate-700 focus:outline-none focus:border-[#6B4DF6] cursor-pointer"
          >
            <option value="Bahasa Indonesia">🇮🇩 Bahasa Indonesia</option>
            <option value="English">🇺🇸 English</option>
          </select>
        </div>

        {/* Zona Waktu */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="text-amber-500 text-sm shrink-0">🕒</span>
            <span className="text-xs font-bold text-slate-700 truncate">
              Zona Waktu
            </span>
          </div>
          <select
            value={settings.timezone}
            onChange={(e) =>
              onChange({ ...settings, timezone: e.target.value })
            }
            className="w-44 px-3 py-2 rounded-xl bg-[#F8F9FD] border border-slate-200/80 text-xs font-bold text-slate-700 focus:outline-none focus:border-[#6B4DF6] cursor-pointer"
          >
            <option value="Asia/Jakarta (GMT+7)">Asia/Jakarta (GMT+7)</option>
            <option value="Asia/Makassar (GMT+8)">Asia/Makassar (GMT+8)</option>
            <option value="Asia/Jayapura (GMT+9)">Asia/Jayapura (GMT+9)</option>
          </select>
        </div>

        {/* Mode Aplikasi */}
        <div className="flex items-center justify-between gap-3 pt-1">
          <div className="flex items-start gap-2.5 min-w-0">
            <span className="text-amber-400 text-sm mt-0.5 shrink-0">★</span>
            <div>
              <p className="text-xs font-bold text-slate-700">Mode Aplikasi</p>
              <p className="text-[11px] text-slate-400 font-medium">
                Aktifkan mode pemeliharaan untuk sementara
              </p>
            </div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={settings.maintenanceMode}
            onClick={() =>
              onChange({
                ...settings,
                maintenanceMode: !settings.maintenanceMode,
              })
            }
            className={`w-11 h-6 rounded-full p-0.5 transition-colors shrink-0 cursor-pointer ${
              settings.maintenanceMode ? "bg-[#6B4DF6]" : "bg-slate-200"
            }`}
          >
            <span
              className={`block w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                settings.maintenanceMode ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
        </div>

        {/* Notifikasi Sistem */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-start gap-2.5 min-w-0">
            <span className="text-[#6B4DF6] text-sm mt-0.5 shrink-0">✦</span>
            <div>
              <p className="text-xs font-bold text-slate-700">
                Notifikasi Sistem
              </p>
              <p className="text-[11px] text-slate-400 font-medium">
                Kirim notifikasi penting ke admin
              </p>
            </div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={settings.systemNotifications}
            onClick={() =>
              onChange({
                ...settings,
                systemNotifications: !settings.systemNotifications,
              })
            }
            className={`w-11 h-6 rounded-full p-0.5 transition-colors shrink-0 cursor-pointer ${
              settings.systemNotifications ? "bg-[#6B4DF6]" : "bg-slate-200"
            }`}
          >
            <span
              className={`block w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                settings.systemNotifications ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  );
}