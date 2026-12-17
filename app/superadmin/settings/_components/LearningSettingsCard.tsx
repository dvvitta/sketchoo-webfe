"use client";

import { Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export interface LearningSettingsData {
  sessionDuration: string;
  challengeLimit: string;
  basePoints: number;
  aiFeatureEnabled: boolean;
}

interface LearningSettingsCardProps {
  settings: LearningSettingsData;
  onChange: (updated: LearningSettingsData) => void;
}

export default function LearningSettingsCard({
  settings,
  onChange,
}: LearningSettingsCardProps) {
  return (
    <div
      className={`bg-white rounded-3xl p-5 sm:p-6 border border-slate-100 shadow-2xs flex flex-col justify-between h-full ${jakarta.className}`}
    >
      {/* Header */}
      <div className="flex items-center gap-2.5 mb-4">
        <span className="w-7 h-7 rounded-lg bg-[#EDE9FE] text-[#6B4DF6] flex items-center justify-center">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M21 5c-1.11-.35-2.33-.5-3.5-.5-1.95 0-4.05.4-5.5 1.5-1.45-1.1-3.55-1.5-5.5-1.5S2.45 4.9 1 6v14.65c0 .25.25.5.5.5.1 0 .15-.05.25-.05C3.1 20.45 5.05 20 6.5 20c1.95 0 4.05.4 5.5 1.5 1.35-.85 3.8-1.5 5.5-1.5 1.65 0 3.35.3 4.75 1.05.1.05.15.05.25.05.25 0 .5-.25.5-.5V6c-.6-.45-1.25-.75-2-1z" />
          </svg>
        </span>
        <h3 className="text-sm sm:text-base font-extrabold text-[#1E1B4B]">
          Pengaturan Pembelajaran
        </h3>
      </div>

      <div className="space-y-4">
        {/* Durasi Sesi Belajar */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="text-amber-500 text-sm shrink-0">🕒</span>
            <span className="text-xs font-bold text-slate-700 truncate">
              Durasi Sesi Belajar
            </span>
          </div>
          <select
            value={settings.sessionDuration}
            onChange={(e) =>
              onChange({ ...settings, sessionDuration: e.target.value })
            }
            className="w-36 px-3 py-2 rounded-xl bg-[#F8F9FD] border border-slate-200/80 text-xs font-bold text-slate-700 focus:outline-none focus:border-[#6B4DF6] cursor-pointer"
          >
            <option value="10 menit">10 menit</option>
            <option value="15 menit">15 menit</option>
            <option value="20 menit">20 menit</option>
            <option value="30 menit">30 menit</option>
          </select>
        </div>

        {/* Batas Kesempatan Challenge */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="text-amber-500 text-sm shrink-0">🏆</span>
            <span className="text-xs font-bold text-slate-700 truncate">
              Batas Kesempatan Challenge
            </span>
          </div>
          <select
            value={settings.challengeLimit}
            onChange={(e) =>
              onChange({ ...settings, challengeLimit: e.target.value })
            }
            className="w-36 px-3 py-2 rounded-xl bg-[#F8F9FD] border border-slate-200/80 text-xs font-bold text-slate-700 focus:outline-none focus:border-[#6B4DF6] cursor-pointer"
          >
            <option value="2 kali">2 kali</option>
            <option value="3 kali">3 kali</option>
            <option value="5 kali">5 kali</option>
          </select>
        </div>

        {/* Poin Dasar per Aktivitas */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="text-amber-400 text-sm shrink-0">★</span>
            <span className="text-xs font-bold text-slate-700 truncate">
              Poin Dasar per Aktivitas
            </span>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="number"
              min={1}
              max={1000}
              value={settings.basePoints}
              onChange={(e) =>
                onChange({
                  ...settings,
                  basePoints: Number(e.target.value) || 0,
                })
              }
              className="w-20 px-3 py-1.5 rounded-xl bg-[#F8F9FD] border border-slate-200/80 text-xs font-bold text-slate-800 focus:bg-white focus:outline-none focus:border-[#6B4DF6]"
            />
            <span className="text-xs font-semibold text-slate-400">poin</span>
          </div>
        </div>

        {/* Aktifkan Fitur AI */}
        <div className="flex items-center justify-between gap-3 pt-1">
          <div className="flex items-start gap-2.5 min-w-0">
            <span className="text-[#6B4DF6] text-sm mt-0.5 shrink-0">✦</span>
            <div>
              <p className="text-xs font-bold text-slate-700">
                Aktifkan Fitur AI
              </p>
              <p className="text-[11px] text-slate-400 font-medium">
                Izinkan fitur AI untuk generasi gambar &amp; cerita
              </p>
            </div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={settings.aiFeatureEnabled}
            onClick={() =>
              onChange({
                ...settings,
                aiFeatureEnabled: !settings.aiFeatureEnabled,
              })
            }
            className={`w-11 h-6 rounded-full p-0.5 transition-colors shrink-0 cursor-pointer ${
              settings.aiFeatureEnabled ? "bg-[#6B4DF6]" : "bg-slate-200"
            }`}
          >
            <span
              className={`block w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                settings.aiFeatureEnabled ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  );
}