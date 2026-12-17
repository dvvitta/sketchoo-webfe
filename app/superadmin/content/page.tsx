"use client";

import { useState } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import SuperAdminSidebar from "../dashboard/_components/SuperAdminSidebar";
import SuperAdminHeader from "../dashboard/_components/SuperAdminHeader";
import ContentStatCards from "./_components/ContentStatCards";
import ContentTable, {
  ContentCategory,
  ContentRowItem,
} from "./_components/ContentTable";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const defaultContents: ContentRowItem[] = [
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

export default function SuperAdminContentPage() {
  const [contents, setContents] = useState<ContentRowItem[]>(defaultContents);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<ContentCategory>("Cerita");
  const [level, setLevel] = useState("TK A");

  const handleAddContent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const created: ContentRowItem = {
      id: `CNT-00${contents.length + 1}`,
      title: title.trim(),
      description:
        description.trim() || "Konten pembelajaran interaktif SKETCHOO...",
      category,
      level,
      uploadedAt: "Hari Ini",
      status: "Aktif",
      thumbnailBg: "from-[#EDE9FE] to-[#DCFCE7]",
      thumbnailAccent: "bg-violet-200 text-violet-900",
    };

    setContents([created, ...contents]);
    setTitle("");
    setDescription("");
    setIsModalOpen(false);
  };

  const handleDeleteContent = (id: string) => {
    setContents((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className={`flex min-h-screen bg-[#F5F3FF] ${jakarta.className}`}>
      {/* Sidebar Kiri */}
      <SuperAdminSidebar />

      {/* Konten Utama */}
      <main className="flex-1 p-6 sm:p-8 overflow-y-auto">
        <SuperAdminHeader />

        {/* Container Putih Utama */}
        <div className="bg-white rounded-[2rem] p-6 sm:p-8 border border-slate-100 shadow-xs">
          {/* Header Section + Tombol Tambah Konten */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-100">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-[#EDE9FE] text-[#6B4DF6] flex items-center justify-center shrink-0">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M21 5c-1.11-.35-2.33-.5-3.5-.5-1.95 0-4.05.4-5.5 1.5-1.45-1.1-3.55-1.5-5.5-1.5S2.45 4.9 1 6v14.65c0 .25.25.5.5.5.1 0 .15-.05.25-.05C3.1 20.45 5.05 20 6.5 20c1.95 0 4.05.4 5.5 1.5 1.35-.85 3.8-1.5 5.5-1.5 1.65 0 3.35.3 4.75 1.05.1.05.15.05.25.05.25 0 .5-.25.5-.5V6c-.6-.45-1.25-.75-2-1z" />
                </svg>
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-extrabold text-[#1E1B4B]">
                  Kelola Konten
                </h2>
                <p className="text-xs font-medium text-slate-400 mt-0.5">
                  Tambah, edit, dan kelola semua konten pembelajaran
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="bg-gradient-to-r from-[#6B4DF6] to-[#7E57FA] hover:from-[#5A38F5] hover:to-[#7046FA] text-white text-xs sm:text-sm font-bold px-5 py-3 rounded-full flex items-center justify-center gap-2 shadow-md shadow-indigo-300/40 transition-all hover:scale-[1.01] active:scale-95 cursor-pointer self-start sm:self-center"
            >
              <span className="text-base leading-none">+</span>
              <span>Tambah Konten</span>
            </button>
          </div>

          {/* 4 Kartu Statistik Konten */}
          <ContentStatCards />

          {/* Filter Tab, Pencarian & Tabel Konten */}
          <ContentTable
            contents={contents}
            onDeleteContent={handleDeleteContent}
          />
        </div>
      </main>

      {/* Modal Tambah Konten */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-md p-6 sm:p-7 shadow-2xl border border-slate-100">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-extrabold text-[#1E1B4B]">
                Tambah Konten Pembelajaran
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center text-sm font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddContent} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">
                  Judul Konten
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Contoh: Mewarnai Hewan Laut"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F8F7FE] border border-slate-200 text-xs font-semibold text-slate-800 focus:bg-white focus:outline-none focus:border-[#6B4DF6]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">
                  Deskripsi Singkat
                </label>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Deskripsi singkat konten..."
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F8F7FE] border border-slate-200 text-xs font-semibold text-slate-800 focus:bg-white focus:outline-none focus:border-[#6B4DF6]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">
                    Kategori
                  </label>
                  <select
                    value={category}
                    onChange={(e) =>
                      setCategory(e.target.value as ContentCategory)
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F7FE] border border-slate-200 text-xs font-semibold text-slate-800 focus:bg-white focus:outline-none focus:border-[#6B4DF6]"
                  >
                    <option value="Cerita">Cerita</option>
                    <option value="Gambar">Gambar</option>
                    <option value="Video">Video</option>
                    <option value="Audio">Audio</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">
                    Tingkat
                  </label>
                  <select
                    value={level}
                    onChange={(e) => setLevel(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F7FE] border border-slate-200 text-xs font-semibold text-slate-800 focus:bg-white focus:outline-none focus:border-[#6B4DF6]"
                  >
                    <option value="TK A">TK A</option>
                    <option value="TK B">TK B</option>
                    <option value="TK C">TK C</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#6B4DF6] hover:bg-[#5A38F5] text-white text-xs font-bold shadow-sm cursor-pointer"
                >
                  Simpan Konten
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}