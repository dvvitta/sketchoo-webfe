"use client";

import { useState } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export type ContentCategory = "Gambar" | "Cerita" | "Video" | "Audio";

export interface ContentRowItem {
  id: string;
  title: string;
  description: string;
  category: ContentCategory;
  level: string;
  uploadedAt: string;
  status: "Aktif" | "Nonaktif";
  thumbnailBg: string;
  thumbnailAccent: string;
}

const initialContents: ContentRowItem[] = [
  {
    id: "CNT-001",
    title: "Petualangan di Hutan Ajaib",
    description: "Ayo jelajahi hutan bersama Gajah Lila...",
    category: "Cerita",
    level: "TK A",
    uploadedAt: "28 Apr 2025",
    status: "Aktif",
    thumbnailBg: "from-[#E0F2FE] to-[#FCE7F3]",
    thumbnailAccent: "bg-indigo-200 text-indigo-800",
  },
  {
    id: "CNT-002",
    title: "Mengenal Warna",
    description: "Belajar warna dengan cara yang menyenangkan...",
    category: "Gambar",
    level: "TK B",
    uploadedAt: "27 Apr 2025",
    status: "Aktif",
    thumbnailBg: "from-[#FEF3C7] to-[#E0F2FE]",
    thumbnailAccent: "bg-amber-200 text-amber-900",
  },
  {
    id: "CNT-003",
    title: "Kisah Rani dan Kucingnya",
    description: "Sebuah cerita tentang persahabatan...",
    category: "Cerita",
    level: "TK C",
    uploadedAt: "26 Apr 2025",
    status: "Aktif",
    thumbnailBg: "from-[#FCE7F3] to-[#EDE9FE]",
    thumbnailAccent: "bg-rose-200 text-rose-800",
  },
  {
    id: "CNT-004",
    title: "Mengenal Angka 1-10",
    description: "Video pembelajaran angka dengan lagu...",
    category: "Video",
    level: "TK A",
    uploadedAt: "25 Apr 2025",
    status: "Aktif",
    thumbnailBg: "from-[#DBEAFE] to-[#E0E7FF]",
    thumbnailAccent: "bg-blue-200 text-blue-800",
  },
  {
    id: "CNT-005",
    title: "Lagu Semangat Belajar",
    description: "Yuk bernyanyi bersama Gajah Lila!",
    category: "Audio",
    level: "TK B",
    uploadedAt: "24 Apr 2025",
    status: "Nonaktif",
    thumbnailBg: "from-[#F3E8FF] to-[#E0F2FE]",
    thumbnailAccent: "bg-purple-200 text-purple-800",
  },
];

interface ContentTableProps {
  contents?: ContentRowItem[];
  onDeleteContent?: (id: string) => void;
}

const categoryTabs: Array<"Semua Konten" | ContentCategory> = [
  "Semua Konten",
  "Gambar",
  "Cerita",
  "Video",
  "Audio",
];

export default function ContentTable({
  contents = initialContents,
  onDeleteContent,
}: ContentTableProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState<"Semua Konten" | ContentCategory>(
    "Semua Konten"
  );
  const [categoryFilter, setCategoryFilter] = useState("Semua Kategori");
  const [levelFilter, setLevelFilter] = useState("Semua Tingkat");
  const [statusFilter, setStatusFilter] = useState("Semua Status");
  const [dateFilter, setDateFilter] = useState("Rentang Tanggal");

  const filteredContents = contents.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesTab =
      activeTab === "Semua Konten" || item.category === activeTab;

    const matchesDropdownCategory =
      categoryFilter === "Semua Kategori" || item.category === categoryFilter;

    const matchesLevel =
      levelFilter === "Semua Tingkat" || item.level === levelFilter;

    const matchesStatus =
      statusFilter === "Semua Status" || item.status === statusFilter;

    return (
      matchesSearch &&
      matchesTab &&
      matchesDropdownCategory &&
      matchesLevel &&
      matchesStatus
    );
  });

  const renderCategoryBadge = (category: ContentCategory) => {
    switch (category) {
      case "Cerita":
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FEF3C7] text-[#D97706] text-[11px] font-bold">
            <span>★</span>
            <span>Cerita</span>
          </span>
        );
      case "Gambar":
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#DCFCE7] text-[#059669] text-[11px] font-bold">
            <span>🖼</span>
            <span>Gambar</span>
          </span>
        );
      case "Video":
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#E0E7FF] text-[#4F46E5] text-[11px] font-bold">
            <span>▶</span>
            <span>Video</span>
          </span>
        );
      case "Audio":
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#F3E8FF] text-[#9333EA] text-[11px] font-bold">
            <span>♫</span>
            <span>Audio</span>
          </span>
        );
    }
  };

  return (
    <div className={jakarta.className}>
      {/* Bar Pencarian & Dropdown Filter */}
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <div className="relative flex-1 min-w-[210px]">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </span>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Cari judul konten..."
            className="w-full pl-10 pr-4 py-2.5 rounded-full bg-[#F8F9FD] border border-slate-200/80 text-xs text-slate-800 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#6B4DF6] transition font-medium"
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="px-4 py-2.5 rounded-full bg-[#F8F9FD] border border-slate-200/80 text-xs font-semibold text-slate-600 focus:outline-none focus:border-[#6B4DF6] cursor-pointer"
        >
          <option value="Semua Kategori">Semua Kategori</option>
          <option value="Gambar">Gambar</option>
          <option value="Cerita">Cerita</option>
          <option value="Video">Video</option>
          <option value="Audio">Audio</option>
        </select>

        <select
          value={levelFilter}
          onChange={(e) => setLevelFilter(e.target.value)}
          className="px-4 py-2.5 rounded-full bg-[#F8F9FD] border border-slate-200/80 text-xs font-semibold text-slate-600 focus:outline-none focus:border-[#6B4DF6] cursor-pointer"
        >
          <option value="Semua Tingkat">Semua Tingkat</option>
          <option value="TK A">TK A</option>
          <option value="TK B">TK B</option>
          <option value="TK C">TK C</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2.5 rounded-full bg-[#F8F9FD] border border-slate-200/80 text-xs font-semibold text-slate-600 focus:outline-none focus:border-[#6B4DF6] cursor-pointer"
        >
          <option value="Semua Status">Semua Status</option>
          <option value="Aktif">Aktif</option>
          <option value="Nonaktif">Nonaktif</option>
        </select>

        <div className="relative flex items-center">
          <span className="absolute left-3.5 text-[#6B4DF6] pointer-events-none">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
          </span>
          <select
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="pl-9 pr-4 py-2.5 rounded-full bg-[#F8F9FD] border border-slate-200/80 text-xs font-semibold text-slate-600 focus:outline-none focus:border-[#6B4DF6] cursor-pointer"
          >
            <option value="Rentang Tanggal">Rentang Tanggal</option>
            <option value="7 Hari Terakhir">7 Hari Terakhir</option>
            <option value="30 Hari Terakhir">30 Hari Terakhir</option>
          </select>
        </div>
      </div>

      {/* Tab Pill Kategori */}
      <div className="flex flex-wrap items-center gap-2 mb-5">
        {categoryTabs.map((tab) => {
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                isActive
                  ? "bg-[#6B4DF6] text-white shadow-xs"
                  : "bg-[#F4F3FF] text-slate-600 hover:bg-[#EAE7FF]"
              }`}
            >
              <span>{tab}</span>
            </button>
          );
        })}
      </div>

      {/* Tabel Data Konten */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="bg-[#F4F3FF] text-[#4C3D99] font-extrabold">
              <th className="py-3.5 px-4 rounded-l-2xl w-12">No</th>
              <th className="py-3.5 px-4">Thumbnail</th>
              <th className="py-3.5 px-4">Judul Konten</th>
              <th className="py-3.5 px-4">Kategori</th>
              <th className="py-3.5 px-4">Tingkat</th>
              <th className="py-3.5 px-4">Tanggal Upload</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 px-4 text-center rounded-r-2xl">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-semibold text-slate-700">
            {filteredContents.length === 0 ? (
              <tr>
                <td
                  colSpan={8}
                  className="py-10 text-center text-slate-400 font-medium"
                >
                  Tidak ada konten pembelajaran yang ditemukan.
                </td>
              </tr>
            ) : (
              filteredContents.map((item, idx) => (
                <tr
                  key={item.id}
                  className="hover:bg-[#FAF9FF] transition-colors"
                >
                  <td className="py-3.5 px-4 text-slate-500 font-bold">
                    {idx + 1}
                  </td>

                  {/* Thumbnail */}
                  <td className="py-3.5 px-4">
                    <div
                      className={`w-14 h-10 rounded-xl bg-gradient-to-br ${item.thumbnailBg} border border-slate-200/70 flex items-center justify-center shrink-0 overflow-hidden shadow-2xs`}
                    >
                      <span
                        className={`w-7 h-7 rounded-lg ${item.thumbnailAccent} flex items-center justify-center font-extrabold text-xs`}
                      >
                        {item.title.charAt(0)}
                      </span>
                    </div>
                  </td>

                  {/* Judul & Deskripsi */}
                  <td className="py-3.5 px-4">
                    <div className="font-extrabold text-slate-800 text-xs sm:text-[13px]">
                      {item.title}
                    </div>
                    <div className="text-[11px] text-slate-400 font-medium mt-0.5 line-clamp-1">
                      {item.description}
                    </div>
                  </td>

                  {/* Kategori */}
                  <td className="py-3.5 px-4">
                    {renderCategoryBadge(item.category)}
                  </td>

                  {/* Tingkat */}
                  <td className="py-3.5 px-4 font-bold text-slate-600">
                    {item.level}
                  </td>

                  {/* Tanggal Upload */}
                  <td className="py-3.5 px-4 text-slate-500 whitespace-nowrap">
                    {item.uploadedAt}
                  </td>

                  {/* Status */}
                  <td className="py-3.5 px-4">
                    {item.status === "Aktif" ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DCFCE7] text-emerald-700 text-[11px] font-bold">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        Aktif
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FEF3C7] text-amber-700 text-[11px] font-bold">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                        Nonaktif
                      </span>
                    )}
                  </td>

                  {/* Tombol Aksi */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center justify-center gap-1.5">
                      <button
                        type="button"
                        title="Lihat Detail Konten"
                        className="w-7 h-7 rounded-full bg-[#EDE9FE]/70 hover:bg-[#EDE9FE] text-[#6B4DF6] flex items-center justify-center transition cursor-pointer"
                      >
                        <svg
                          className="w-3.5 h-3.5"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" />
                        </svg>
                      </button>

                      <button
                        type="button"
                        title="Edit Konten"
                        className="w-7 h-7 rounded-full bg-[#E0E7FF]/70 hover:bg-[#E0E7FF] text-[#4F46E5] flex items-center justify-center transition cursor-pointer"
                      >
                        <svg
                          className="w-3.5 h-3.5"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a.996.996 0 000-1.41l-2.34-2.34a.996.996 0 00-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
                        </svg>
                      </button>

                      <button
                        type="button"
                        onClick={() => onDeleteContent?.(item.id)}
                        title="Hapus Konten"
                        className="w-7 h-7 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-500 flex items-center justify-center transition cursor-pointer"
                      >
                        <svg
                          className="w-3.5 h-3.5"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mt-6 pt-4 border-t border-slate-100 text-xs text-slate-500 font-medium">
        <span>Menampilkan 1–{filteredContents.length} dari 248 data</span>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            className="w-7 h-7 rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-50 text-slate-400 cursor-pointer"
          >
            &lsaquo;
          </button>
          <button
            type="button"
            className="w-7 h-7 rounded-full bg-[#6B4DF6] text-white font-bold flex items-center justify-center shadow-xs"
          >
            1
          </button>
          <button
            type="button"
            className="w-7 h-7 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-600 font-bold cursor-pointer"
          >
            2
          </button>
          <button
            type="button"
            className="w-7 h-7 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-600 font-bold cursor-pointer"
          >
            3
          </button>
          <span className="px-1 text-slate-400">...</span>
          <button
            type="button"
            className="w-7 h-7 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-600 font-bold cursor-pointer"
          >
            5
          </button>
          <button
            type="button"
            className="w-7 h-7 rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-50 text-slate-600 cursor-pointer"
          >
            &rsaquo;
          </button>
        </div>
      </div>
    </div>
  );
}