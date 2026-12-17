"use client";

import { useState } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export default function ContentManagementCard() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const tiles = [
    {
      id: "cerita",
      label: "Cerita",
      bg: "bg-[#E0E7FF]/70 border-[#C7D2FE]/70",
      icon: "📖",
    },
    {
      id: "aktivitas",
      label: "Aktivitas",
      bg: "bg-[#FEF3C7]/80 border-[#FDE68A]/70",
      icon: "🎨",
    },
    {
      id: "gambar",
      label: "Gambar",
      bg: "bg-[#DCFCE7]/80 border-[#A7F3D0]/70",
      icon: "🖼",
    },
    {
      id: "video",
      label: "Video",
      bg: "bg-[#EDE9FE]/80 border-[#DDD6FE]/70",
      icon: "▶",
    },
    {
      id: "tutorial",
      label: "Tutorial",
      bg: "bg-[#E0F2FE]/80 border-[#BAE6FD]/70",
      icon: "🎓",
    },
  ];

  return (
    <div
      className={`bg-white rounded-3xl p-5 sm:p-6 border border-slate-100 shadow-2xs flex flex-col justify-between h-full ${jakarta.className}`}
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-[#EDE9FE] text-[#6B4DF6] flex items-center justify-center text-xs font-extrabold">
              ⊞
            </span>
            <h3 className="text-sm sm:text-base font-extrabold text-[#1E1B4B]">
              Manajemen Konten
            </h3>
          </div>
          <p className="text-[11px] text-slate-400 font-medium mt-1">
            Atur kategori konten yang tersedia di aplikasi
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            setSelectedCategory(
              selectedCategory ? null : "Semua Kategori Aktif"
            )
          }
          className="px-3.5 py-1.5 rounded-full bg-[#F4F3FF] hover:bg-[#EAE7FF] text-[#6B4DF6] text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer"
        >
          <span>⊞</span>
          <span>Kelola Kategori</span>
        </button>
      </div>

      {/* 5 Tile Kategori */}
      <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 my-auto pt-2">
        {tiles.map((tile) => {
          const isSelected = selectedCategory === tile.label;
          return (
            <button
              key={tile.id}
              type="button"
              onClick={() => setSelectedCategory(tile.label)}
              className={`${tile.bg} border rounded-2xl py-3.5 px-2 flex flex-col items-center justify-center gap-2 transition-all hover:-translate-y-0.5 cursor-pointer ${
                isSelected ? "ring-2 ring-[#6B4DF6]" : ""
              }`}
            >
              <span className="text-xl">{tile.icon}</span>
              <span className="text-xs font-extrabold text-[#1E1B4B]">
                {tile.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}