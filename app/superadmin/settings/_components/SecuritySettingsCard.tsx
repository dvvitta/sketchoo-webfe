"use client";

import { useState } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export default function SecuritySettingsCard() {
  const [statusNotice, setStatusNotice] = useState("");

  const handleBackupNow = () => {
    const payload = JSON.stringify(
      {
        platform: "SKETCHOO",
        exportedAt: new Date().toISOString(),
        status: "backup-snapshot",
      },
      null,
      2
    );
    const blob = new Blob([payload], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "sketchoo-backup-snapshot.json";
    a.click();
    URL.revokeObjectURL(url);
    setStatusNotice("Cadangan data platform berhasil diunduh.");
  };

  return (
    <div
      className={`bg-white rounded-3xl p-5 sm:p-6 border border-slate-100 shadow-2xs flex flex-col justify-between h-full ${jakarta.className}`}
    >
      {/* Header */}
      <div className="flex items-center gap-2.5 mb-4">
        <span className="w-7 h-7 rounded-lg bg-[#EDE9FE] text-[#6B4DF6] flex items-center justify-center">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z" />
          </svg>
        </span>
        <h3 className="text-sm sm:text-base font-extrabold text-[#1E1B4B]">
          Pengaturan Keamanan
        </h3>
      </div>

      <div className="space-y-3.5">
        {/* Syarat & Ketentuan */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-start gap-2.5 min-w-0">
            <span className="text-[#6B4DF6] text-sm mt-0.5 shrink-0">📄</span>
            <div>
              <p className="text-xs font-bold text-slate-700">
                Syarat &amp; Ketentuan
              </p>
              <p className="text-[11px] text-slate-400 font-medium">
                Kelola syarat dan ketentuan penggunaan
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() =>
              setStatusNotice("Editor Syarat & Ketentuan siap digunakan.")
            }
            className="px-3.5 py-1.5 rounded-full bg-[#F4F3FF] hover:bg-[#EAE7FF] text-[#6B4DF6] text-xs font-bold inline-flex items-center gap-1 shrink-0 transition cursor-pointer"
          >
            <span>✎</span>
            <span>Atur</span>
          </button>
        </div>

        {/* Kebijakan Privasi */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-start gap-2.5 min-w-0">
            <span className="text-amber-500 text-sm mt-0.5 shrink-0">🔒</span>
            <div>
              <p className="text-xs font-bold text-slate-700">
                Kebijakan Privasi
              </p>
              <p className="text-[11px] text-slate-400 font-medium">
                Kelola kebijakan privasi aplikasi
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() =>
              setStatusNotice("Editor Kebijakan Privasi siap digunakan.")
            }
            className="px-3.5 py-1.5 rounded-full bg-[#F4F3FF] hover:bg-[#EAE7FF] text-[#6B4DF6] text-xs font-bold inline-flex items-center gap-1 shrink-0 transition cursor-pointer"
          >
            <span>✎</span>
            <span>Atur</span>
          </button>
        </div>

        {/* Backup Data */}
        <div className="flex items-center justify-between gap-3 pt-1">
          <div className="flex items-start gap-2.5 min-w-0">
            <span className="text-[#6B4DF6] text-sm mt-0.5 shrink-0">☁</span>
            <div>
              <p className="text-xs font-bold text-slate-700">Backup Data</p>
              <p className="text-[11px] text-slate-400 font-medium">
                Unduh cadangan data platform
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleBackupNow}
            className="px-4 py-2 rounded-full bg-[#6B4DF6] hover:bg-[#5A38F5] text-white text-xs font-bold inline-flex items-center gap-1.5 shrink-0 shadow-xs transition cursor-pointer"
          >
            <span>↓</span>
            <span>Backup Sekarang</span>
          </button>
        </div>
      </div>

      {statusNotice && (
        <p className="text-[11px] font-bold text-emerald-600 mt-3">
          ✓ {statusNotice}
        </p>
      )}
    </div>
  );
}