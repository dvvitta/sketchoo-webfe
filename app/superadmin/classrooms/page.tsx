"use client";

import { useState } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import SuperAdminSidebar from "../dashboard/_components/SuperAdminSidebar";
import SuperAdminHeader from "../dashboard/_components/SuperAdminHeader";
import ClassroomStatCards from "./_components/ClassroomStatCards";
import ClassroomTable, { ClassroomRowItem } from "./_components/ClassroomTable";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const defaultClassrooms: ClassroomRowItem[] = [
  {
    id: "CLS-001",
    codeBadge: "A",
    badgeBg: "bg-[#E0E7FF]",
    badgeText: "text-[#4F46E5]",
    name: "Kelompok A",
    school: "TK Harapan Bangsa",
    level: "TK A",
    studentCount: 32,
    homeroomTeacher: "Siti Aisyah",
    teacherBg: "bg-rose-100",
    teacherText: "text-rose-800",
    status: "Aktif",
  },
  {
    id: "CLS-002",
    codeBadge: "B",
    badgeBg: "bg-[#F3E8FF]",
    badgeText: "text-[#9333EA]",
    name: "Kelompok B",
    school: "TK Harapan Bangsa",
    level: "TK B",
    studentCount: 30,
    homeroomTeacher: "Budi Santoso",
    teacherBg: "bg-teal-100",
    teacherText: "text-teal-800",
    status: "Aktif",
  },
  {
    id: "CLS-003",
    codeBadge: "C",
    badgeBg: "bg-[#FCE7F3]",
    badgeText: "text-[#DB2777]",
    name: "Kelompok C",
    school: "TK Ceria Anak",
    level: "TK A",
    studentCount: 28,
    homeroomTeacher: "Dewi Lestari",
    teacherBg: "bg-purple-100",
    teacherText: "text-purple-800",
    status: "Aktif",
  },
  {
    id: "CLS-004",
    codeBadge: "D",
    badgeBg: "bg-[#DCFCE7]",
    badgeText: "text-[#16A34A]",
    name: "Kelompok D",
    school: "TK Ceria Anak",
    level: "TK B",
    studentCount: 26,
    homeroomTeacher: "Raka Setiawan",
    teacherBg: "bg-sky-100",
    teacherText: "text-sky-800",
    status: "Aktif",
  },
  {
    id: "CLS-005",
    codeBadge: "E",
    badgeBg: "bg-[#FEF3C7]",
    badgeText: "text-[#D97706]",
    name: "Kelompok E",
    school: "SD Pelangi",
    level: "Kelas 1",
    studentCount: 24,
    homeroomTeacher: "Nadia Putri",
    teacherBg: "bg-amber-100",
    teacherText: "text-amber-800",
    status: "Nonaktif",
  },
];

export default function SuperAdminClassroomsPage() {
  const [classrooms, setClassrooms] =
    useState<ClassroomRowItem[]>(defaultClassrooms);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [school, setSchool] = useState("TK Harapan Bangsa");
  const [level, setLevel] = useState("TK A");
  const [homeroomTeacher, setHomeroomTeacher] = useState("");

  const handleAddClassroom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !homeroomTeacher.trim()) return;

    const letter = name.trim().charAt(name.trim().length - 1).toUpperCase() || "K";
    const created: ClassroomRowItem = {
      id: `CLS-00${classrooms.length + 1}`,
      codeBadge: letter,
      badgeBg: "bg-[#EDE9FE]",
      badgeText: "text-[#6B4DF6]",
      name: name.trim(),
      school,
      level,
      studentCount: 0,
      homeroomTeacher: homeroomTeacher.trim(),
      teacherBg: "bg-indigo-100",
      teacherText: "text-indigo-800",
      status: "Aktif",
    };

    setClassrooms([created, ...classrooms]);
    setName("");
    setHomeroomTeacher("");
    setIsModalOpen(false);
  };

  const handleDeleteClassroom = (id: string) => {
    setClassrooms((prev) => prev.filter((item) => item.id !== id));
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
          {/* Header Section + Tombol Tambah Kelas */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-100">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-[#EDE9FE] text-[#6B4DF6] flex items-center justify-center shrink-0">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 3L2 8l10 5 8-4v6h2V8L12 3zm-6 8.18V16c0 1.66 2.69 3 6 3s6-1.34 6-3v-4.82l-6 3-6-3z" />
                </svg>
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-extrabold text-[#1E1B4B]">
                  Kelola Kelas
                </h2>
                <p className="text-xs font-medium text-slate-400 mt-0.5">
                  Atur dan pantau kelas di seluruh sekolah
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="bg-gradient-to-r from-[#6B4DF6] to-[#7E57FA] hover:from-[#5A38F5] hover:to-[#7046FA] text-white text-xs sm:text-sm font-bold px-5 py-3 rounded-full flex items-center justify-center gap-2 shadow-md shadow-indigo-300/40 transition-all hover:scale-[1.01] active:scale-95 cursor-pointer self-start sm:self-center"
            >
              <span className="text-base leading-none">+</span>
              <span>Tambah Kelas</span>
            </button>
          </div>

          {/* 4 Kartu Statistik Kelas */}
          <ClassroomStatCards />

          {/* Tabel & Filter Kelas */}
          <ClassroomTable
            classrooms={classrooms}
            onDeleteClassroom={handleDeleteClassroom}
          />
        </div>
      </main>

      {/* Modal Tambah Kelas */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-md p-6 sm:p-7 shadow-2xl border border-slate-100">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-extrabold text-[#1E1B4B]">
                Tambah Kelas Baru
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center text-sm font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddClassroom} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">
                  Nama Kelas
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Kelompok F"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F8F7FE] border border-slate-200 text-xs font-semibold text-slate-800 focus:bg-white focus:outline-none focus:border-[#6B4DF6]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">
                  Sekolah
                </label>
                <select
                  value={school}
                  onChange={(e) => setSchool(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F8F7FE] border border-slate-200 text-xs font-semibold text-slate-800 focus:bg-white focus:outline-none focus:border-[#6B4DF6]"
                >
                  <option value="TK Harapan Bangsa">TK Harapan Bangsa</option>
                  <option value="TK Ceria Anak">TK Ceria Anak</option>
                  <option value="SD Pelangi">SD Pelangi</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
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
                    <option value="Kelas 1">Kelas 1</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">
                    Wali Kelas
                  </label>
                  <input
                    type="text"
                    required
                    value={homeroomTeacher}
                    onChange={(e) => setHomeroomTeacher(e.target.value)}
                    placeholder="Nama guru"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F7FE] border border-slate-200 text-xs font-semibold text-slate-800 focus:bg-white focus:outline-none focus:border-[#6B4DF6]"
                  />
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
                  Simpan Kelas
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}