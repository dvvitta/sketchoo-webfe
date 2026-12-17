"use client";

import { useState } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export interface PlatformInfoData {
  appName: string;
  description: string;
  appVersion: string;
  backendVersion: string;
  releaseDate: string;
}

interface PlatformInfoCardProps {
  info: PlatformInfoData;
  onChange: (updated: PlatformInfoData) => void;
}

export default function PlatformInfoCard({
  info,
  onChange,
}: PlatformInfoCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState<PlatformInfoData>(info);

  const handleOpenEdit = () => {
    setDraft(info);
    setIsEditing(true);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    onChange(draft);
    setIsEditing(false);
  };

  return (
    <div
      className={`bg-white rounded-3xl p-5 sm:p-6 border border-slate-100 shadow-2xs flex flex-col justify-between h-full ${jakarta.className}`}
    >
      {/* Header Kartu */}
      <div className="flex items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2.5">
          <span className="w-7 h-7 rounded-lg bg-[#EDE9FE] text-[#6B4DF6] flex items-center justify-center">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M4 4h7v7H4zm9 0h7v7h-7zm-9 9h7v7H4zm9 0h7v7h-7z" />
            </svg>
          </span>
          <h3 className="text-sm sm:text-base font-extrabold text-[#1E1B4B]">
            Informasi Platform
          </h3>
        </div>

        <button
          type="button"
          onClick={handleOpenEdit}
          className="px-3.5 py-1.5 rounded-full bg-[#F4F3FF] hover:bg-[#EAE7FF] text-[#6B4DF6] text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer"
        >
          <span>✎</span>
          <span>Ubah Informasi</span>
        </button>
      </div>

      {/* Konten Utama */}
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 my-auto">
        {/* Panel Ilustrasi Maskot */}
        <div className="w-36 h-36 sm:w-40 sm:h-40 rounded-2xl bg-gradient-to-br from-[#EDE9FE] via-[#FCE7F3] to-[#E0F2FE] border border-[#DDD6FE]/70 flex flex-col items-center justify-center shrink-0 p-3 relative overflow-hidden">
          <div className="w-16 h-16 rounded-full bg-amber-200/80 flex items-center justify-center shadow-2xs mb-1">
            <span className="text-3xl">🏆</span>
          </div>
          <span className="px-2.5 py-0.5 rounded-full bg-white/90 text-[#6B4DF6] text-[10px] font-extrabold shadow-2xs">
            SKETCHOO
          </span>
        </div>

        {/* Detail Informasi */}
        <div className="flex-1 min-w-0 text-center sm:text-left">
          <div className="inline-flex items-center gap-1.5">
            <h4 className="text-base sm:text-lg font-extrabold text-[#1E1B4B] tracking-wide">
              {info.appName}
            </h4>
            <button
              type="button"
              onClick={handleOpenEdit}
              title="Edit deskripsi"
              className="text-[#6B4DF6] hover:text-[#5A38F5] text-xs cursor-pointer"
            >
              ✎
            </button>
          </div>

          <p className="text-xs text-slate-500 font-medium leading-relaxed mt-1 mb-3.5">
            {info.description}
          </p>

          <div className="space-y-1.5 text-xs">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <span className="text-slate-400 font-semibold w-28 text-left">
                Versi Aplikasi
              </span>
              <span className="text-slate-400">:</span>
              <span className="font-bold text-slate-700">{info.appVersion}</span>
            </div>
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <span className="text-slate-400 font-semibold w-28 text-left">
                Versi Backend
              </span>
              <span className="text-slate-400">:</span>
              <span className="font-bold text-slate-700">
                {info.backendVersion}
              </span>
            </div>
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <span className="text-slate-400 font-semibold w-28 text-left">
                Tanggal Rilis
              </span>
              <span className="text-slate-400">:</span>
              <span className="font-bold text-slate-700">
                {info.releaseDate}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Ubah Informasi */}
      {isEditing && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-md p-6 shadow-2xl border border-slate-100">
            <h4 className="text-base font-extrabold text-[#1E1B4B] mb-4">
              Ubah Informasi Platform
            </h4>
            <form onSubmit={handleSaveEdit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Nama Platform
                </label>
                <input
                  type="text"
                  required
                  value={draft.appName}
                  onChange={(e) =>
                    setDraft({ ...draft, appName: e.target.value })
                  }
                  className="w-full px-3.5 py-2 rounded-xl bg-[#F8F7FE] border border-slate-200 text-xs font-semibold text-slate-800 focus:bg-white focus:outline-none focus:border-[#6B4DF6]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Deskripsi Platform
                </label>
                <textarea
                  rows={3}
                  required
                  value={draft.description}
                  onChange={(e) =>
                    setDraft({ ...draft, description: e.target.value })
                  }
                  className="w-full px-3.5 py-2 rounded-xl bg-[#F8F7FE] border border-slate-200 text-xs font-semibold text-slate-800 focus:bg-white focus:outline-none focus:border-[#6B4DF6]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Versi Aplikasi
                  </label>
                  <input
                    type="text"
                    value={draft.appVersion}
                    onChange={(e) =>
                      setDraft({ ...draft, appVersion: e.target.value })
                    }
                    className="w-full px-3.5 py-2 rounded-xl bg-[#F8F7FE] border border-slate-200 text-xs font-semibold text-slate-800 focus:bg-white focus:outline-none focus:border-[#6B4DF6]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Versi Backend
                  </label>
                  <input
                    type="text"
                    value={draft.backendVersion}
                    onChange={(e) =>
                      setDraft({ ...draft, backendVersion: e.target.value })
                    }
                    className="w-full px-3.5 py-2 rounded-xl bg-[#F8F7FE] border border-slate-200 text-xs font-semibold text-slate-800 focus:bg-white focus:outline-none focus:border-[#6B4DF6]"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#6B4DF6] text-white text-xs font-bold cursor-pointer"
                >
                  Terapkan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}