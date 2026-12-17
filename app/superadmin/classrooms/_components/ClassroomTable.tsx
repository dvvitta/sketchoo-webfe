"use client";

import { useState } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export interface ClassroomRowItem {
  id: string;
  codeBadge: string;
  badgeBg: string;
  badgeText: string;
  name: string;
  school: string;
  level: string;
  studentCount: number;
  homeroomTeacher: string;
  teacherBg: string;
  teacherText: string;
  status: "Aktif" | "Nonaktif";
}

const initialClassrooms: ClassroomRowItem[] = [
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

interface ClassroomTableProps {
  classrooms?: ClassroomRowItem[];
  onDeleteClassroom?: (id: string) => void;
}

export default function ClassroomTable({
  classrooms = initialClassrooms,
  onDeleteClassroom,
}: ClassroomTableProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [schoolFilter, setSchoolFilter] = useState("Semua Sekolah");
  const [levelFilter, setLevelFilter] = useState("Semua Tingkat");
  const [statusFilter, setStatusFilter] = useState("Semua Status");
  const [dateFilter, setDateFilter] = useState("Rentang Tanggal");

  const filteredClassrooms = classrooms.filter((cls) => {
    const matchesSearch =
      cls.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cls.school.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cls.homeroomTeacher.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesSchool =
      schoolFilter === "Semua Sekolah" || cls.school === schoolFilter;
    const matchesLevel =
      levelFilter === "Semua Tingkat" || cls.level === levelFilter;
    const matchesStatus =
      statusFilter === "Semua Status" || cls.status === statusFilter;

    return matchesSearch && matchesSchool && matchesLevel && matchesStatus;
  });

  return (
    <div className={jakarta.className}>
      {/* Bar Pencarian & Filter */}
      <div className="flex flex-wrap items-center gap-3 mb-5">
        {/* Input Pencarian */}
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
            placeholder="Cari nama kelas..."
            className="w-full pl-10 pr-4 py-2.5 rounded-full bg-[#F8F9FD] border border-slate-200/80 text-xs text-slate-800 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#6B4DF6] transition font-medium"
          />
        </div>

        {/* Filter Sekolah */}
        <select
          value={schoolFilter}
          onChange={(e) => setSchoolFilter(e.target.value)}
          className="px-4 py-2.5 rounded-full bg-[#F8F9FD] border border-slate-200/80 text-xs font-semibold text-slate-600 focus:outline-none focus:border-[#6B4DF6] cursor-pointer"
        >
          <option value="Semua Sekolah">Semua Sekolah</option>
          <option value="TK Harapan Bangsa">TK Harapan Bangsa</option>
          <option value="TK Ceria Anak">TK Ceria Anak</option>
          <option value="SD Pelangi">SD Pelangi</option>
        </select>

        {/* Filter Tingkat */}
        <select
          value={levelFilter}
          onChange={(e) => setLevelFilter(e.target.value)}
          className="px-4 py-2.5 rounded-full bg-[#F8F9FD] border border-slate-200/80 text-xs font-semibold text-slate-600 focus:outline-none focus:border-[#6B4DF6] cursor-pointer"
        >
          <option value="Semua Tingkat">Semua Tingkat</option>
          <option value="TK A">TK A</option>
          <option value="TK B">TK B</option>
          <option value="Kelas 1">Kelas 1</option>
        </select>

        {/* Filter Status */}
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2.5 rounded-full bg-[#F8F9FD] border border-slate-200/80 text-xs font-semibold text-slate-600 focus:outline-none focus:border-[#6B4DF6] cursor-pointer"
        >
          <option value="Semua Status">Semua Status</option>
          <option value="Aktif">Aktif</option>
          <option value="Nonaktif">Nonaktif</option>
        </select>

        {/* Filter Rentang Tanggal */}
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
            <option value="Semester Ini">Semester Ini</option>
            <option value="Tahun Ajaran 2025/2026">Tahun Ajaran 2025/2026</option>
          </select>
        </div>
      </div>

      {/* Tabel Data Kelas */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="bg-[#F4F3FF] text-[#4C3D99] font-extrabold">
              <th className="py-3.5 px-4 rounded-l-2xl w-12">No</th>
              <th className="py-3.5 px-4">Nama Kelas</th>
              <th className="py-3.5 px-4">Sekolah</th>
              <th className="py-3.5 px-4">Tingkat</th>
              <th className="py-3.5 px-4">Jumlah Siswa</th>
              <th className="py-3.5 px-4">Wali Kelas</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 px-4 text-center rounded-r-2xl">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-semibold text-slate-700">
            {filteredClassrooms.length === 0 ? (
              <tr>
                <td
                  colSpan={8}
                  className="py-10 text-center text-slate-400 font-medium"
                >
                  Tidak ada data kelas yang sesuai filter.
                </td>
              </tr>
            ) : (
              filteredClassrooms.map((cls, idx) => (
                <tr
                  key={cls.id}
                  className="hover:bg-[#FAF9FF] transition-colors"
                >
                  <td className="py-3.5 px-4 text-slate-500 font-bold">
                    {idx + 1}
                  </td>

                  {/* Nama Kelas & Badge Huruf */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-8 h-8 rounded-full ${cls.badgeBg} ${cls.badgeText} flex items-center justify-center font-extrabold text-xs shrink-0`}
                      >
                        {cls.codeBadge}
                      </div>
                      <span className="font-extrabold text-slate-800 whitespace-nowrap">
                        {cls.name}
                      </span>
                    </div>
                  </td>

                  {/* Sekolah */}
                  <td className="py-3.5 px-4 text-slate-600 whitespace-nowrap">
                    {cls.school}
                  </td>

                  {/* Tingkat */}
                  <td className="py-3.5 px-4 text-slate-600 font-bold whitespace-nowrap">
                    {cls.level}
                  </td>

                  {/* Jumlah Siswa */}
                  <td className="py-3.5 px-4 font-extrabold text-slate-800">
                    {cls.studentCount}
                  </td>

                  {/* Wali Kelas */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`w-7 h-7 rounded-full ${cls.teacherBg} ${cls.teacherText} flex items-center justify-center font-extrabold text-[11px] shrink-0`}
                      >
                        {cls.homeroomTeacher.charAt(0)}
                      </div>
                      <span className="font-bold text-slate-700 whitespace-nowrap">
                        {cls.homeroomTeacher}
                      </span>
                    </div>
                  </td>

                  {/* Status Badge */}
                  <td className="py-3.5 px-4">
                    {cls.status === "Aktif" ? (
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
                      {/* Lihat Detail */}
                      <button
                        type="button"
                        title="Lihat Detail Kelas"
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

                      {/* Edit Kelas */}
                      <button
                        type="button"
                        title="Edit Kelas"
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

                      {/* Hapus Kelas */}
                      <button
                        type="button"
                        onClick={() => onDeleteClassroom?.(cls.id)}
                        title="Hapus Kelas"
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
        <span>Menampilkan 1–{filteredClassrooms.length} dari 24 data</span>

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