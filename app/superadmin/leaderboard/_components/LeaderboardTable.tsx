"use client";

import { useState } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export interface LeaderboardStudentItem {
  id: string;
  rank: number;
  name: string;
  classroom: string;
  points: number;
  lastActivity: string;
  status: "Aktif" | "Nonaktif";
  avatarBg: string;
  avatarText: string;
  completedChallenges: number;
}

const defaultLeaderboardData: LeaderboardStudentItem[] = [
  {
    id: "LB-001",
    rank: 1,
    name: "Andi Pratama",
    classroom: "TK A",
    points: 12530,
    lastActivity: "28 Apr 2025, 14:30",
    status: "Aktif",
    avatarBg: "bg-amber-100",
    avatarText: "text-amber-900",
    completedChallenges: 48,
  },
  {
    id: "LB-002",
    rank: 2,
    name: "Siti Aisyah",
    classroom: "TK B",
    points: 11780,
    lastActivity: "28 Apr 2025, 13:45",
    status: "Aktif",
    avatarBg: "bg-rose-100",
    avatarText: "text-rose-800",
    completedChallenges: 44,
  },
  {
    id: "LB-003",
    rank: 3,
    name: "Budi Santoso",
    classroom: "TK A",
    points: 10920,
    lastActivity: "28 Apr 2025, 12:20",
    status: "Aktif",
    avatarBg: "bg-sky-100",
    avatarText: "text-sky-800",
    completedChallenges: 41,
  },
  {
    id: "LB-004",
    rank: 4,
    name: "Dewi Lestari",
    classroom: "TK B",
    points: 9850,
    lastActivity: "27 Apr 2025, 16:10",
    status: "Aktif",
    avatarBg: "bg-purple-100",
    avatarText: "text-purple-800",
    completedChallenges: 37,
  },
  {
    id: "LB-005",
    rank: 5,
    name: "Raka Setiawan",
    classroom: "TK C",
    points: 9210,
    lastActivity: "27 Apr 2025, 15:50",
    status: "Aktif",
    avatarBg: "bg-emerald-100",
    avatarText: "text-emerald-800",
    completedChallenges: 35,
  },
];

export default function LeaderboardTable() {
  const [scope, setScope] = useState<"Global" | "Per Kelas">("Global");
  const [searchTerm, setSearchTerm] = useState("");
  const [classFilter, setClassFilter] = useState("Semua Kelas");
  const [periodFilter, setPeriodFilter] = useState("7 Hari Terakhir");
  const [selectedStudent, setSelectedStudent] =
    useState<LeaderboardStudentItem | null>(null);

  const filteredData = defaultLeaderboardData.filter((student) => {
    const matchesSearch = student.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesClass =
      classFilter === "Semua Kelas" || student.classroom === classFilter;
    return matchesSearch && matchesClass;
  });

  const handleExportCsv = () => {
    const headers = ["Peringkat,Nama Siswa,Kelas,Total Poin,Aktivitas Terakhir,Status"];
    const rows = filteredData.map(
      (s) =>
        `${s.rank},"${s.name}",${s.classroom},${s.points},"${s.lastActivity}",${s.status}`
    );
    const csvContent = "data:text/csv;charset=utf-8," + [headers, ...rows].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `leaderboard-sketchoo-${scope.toLowerCase()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const renderRankBadge = (rank: number) => {
    if (rank === 1) {
      return (
        <span className="w-6 h-6 rounded-full bg-amber-400 text-amber-950 text-xs font-extrabold inline-flex items-center justify-center shadow-2xs">
          1
        </span>
      );
    }
    if (rank === 2) {
      return (
        <span className="w-6 h-6 rounded-full bg-slate-200 text-slate-700 text-xs font-extrabold inline-flex items-center justify-center shadow-2xs">
          2
        </span>
      );
    }
    if (rank === 3) {
      return (
        <span className="w-6 h-6 rounded-full bg-orange-200 text-orange-800 text-xs font-extrabold inline-flex items-center justify-center shadow-2xs">
          3
        </span>
      );
    }
    return (
      <span className="w-6 text-center text-xs font-bold text-slate-500 inline-block">
        {rank}
      </span>
    );
  };

  return (
    <div className={jakarta.className}>
      {/* Bar Kontrol: Toggle Global/Per Kelas + Filter + Export */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        {/* Toggle Global & Per Kelas */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setScope("Global")}
            className={`px-4 py-2 rounded-full text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
              scope === "Global"
                ? "bg-[#6B4DF6] text-white shadow-xs"
                : "bg-[#F4F3FF] text-slate-600 hover:bg-[#EAE7FF]"
            }`}
          >
            <span>🌐</span>
            <span>Global</span>
          </button>
          <button
            type="button"
            onClick={() => setScope("Per Kelas")}
            className={`px-4 py-2 rounded-full text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
              scope === "Per Kelas"
                ? "bg-[#6B4DF6] text-white shadow-xs"
                : "bg-[#F4F3FF] text-slate-600 hover:bg-[#EAE7FF]"
            }`}
          >
            <span>🎓</span>
            <span>Per Kelas</span>
          </button>
        </div>

        {/* Pencarian & Filter Kanan */}
        <div className="flex flex-wrap items-center gap-2.5 flex-1 justify-end">
          <div className="relative min-w-[180px] sm:w-52">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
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
              placeholder="Cari nama siswa..."
              className="w-full pl-9 pr-3.5 py-2 rounded-full bg-[#F8F9FD] border border-slate-200/80 text-xs text-slate-800 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#6B4DF6] font-medium"
            />
          </div>

          <select
            value={classFilter}
            onChange={(e) => setClassFilter(e.target.value)}
            className="px-3.5 py-2 rounded-full bg-[#F8F9FD] border border-slate-200/80 text-xs font-semibold text-slate-600 focus:outline-none focus:border-[#6B4DF6] cursor-pointer"
          >
            <option value="Semua Kelas">Semua Kelas</option>
            <option value="TK A">TK A</option>
            <option value="TK B">TK B</option>
            <option value="TK C">TK C</option>
          </select>

          <select
            value={periodFilter}
            onChange={(e) => setPeriodFilter(e.target.value)}
            className="px-3.5 py-2 rounded-full bg-[#F8F9FD] border border-slate-200/80 text-xs font-semibold text-slate-600 focus:outline-none focus:border-[#6B4DF6] cursor-pointer"
          >
            <option value="7 Hari Terakhir">7 Hari Terakhir</option>
            <option value="30 Hari Terakhir">30 Hari Terakhir</option>
            <option value="Semua Waktu">Semua Waktu</option>
          </select>

          <button
            type="button"
            onClick={handleExportCsv}
            className="px-4 py-2 rounded-full bg-[#6B4DF6] hover:bg-[#5A38F5] text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition cursor-pointer"
          >
            <span>↓</span>
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Tabel Leaderboard */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="bg-[#F4F3FF] text-[#4C3D99] font-extrabold">
              <th className="py-3.5 px-4 rounded-l-2xl w-20">Peringkat</th>
              <th className="py-3.5 px-4">Nama Siswa</th>
              <th className="py-3.5 px-4">Kelas</th>
              <th className="py-3.5 px-4">Total Poin</th>
              <th className="py-3.5 px-4">Aktivitas Terakhir</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 px-4 text-right rounded-r-2xl">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-semibold text-slate-700">
            {filteredData.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="py-10 text-center text-slate-400 font-medium"
                >
                  Data peringkat siswa tidak ditemukan.
                </td>
              </tr>
            ) : (
              filteredData.map((student) => (
                <tr
                  key={student.id}
                  className="hover:bg-[#FAF9FF] transition-colors"
                >
                  {/* Peringkat */}
                  <td className="py-3.5 px-4">{renderRankBadge(student.rank)}</td>

                  {/* Nama Siswa & Avatar */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-8 h-8 rounded-full ${student.avatarBg} ${student.avatarText} flex items-center justify-center font-extrabold text-xs shrink-0`}
                      >
                        {student.name.charAt(0)}
                      </div>
                      <span className="font-extrabold text-slate-800 whitespace-nowrap">
                        {student.name}
                      </span>
                    </div>
                  </td>

                  {/* Kelas */}
                  <td className="py-3.5 px-4 font-bold text-slate-600">
                    {student.classroom}
                  </td>

                  {/* Total Poin */}
                  <td className="py-3.5 px-4">
                    <span className="inline-flex items-center gap-1.5 font-extrabold text-slate-800">
                      <span className="text-amber-400 text-sm">★</span>
                      <span>{student.points.toLocaleString("id-ID")}</span>
                    </span>
                  </td>

                  {/* Aktivitas Terakhir */}
                  <td className="py-3.5 px-4 text-slate-500 whitespace-nowrap">
                    {student.lastActivity}
                  </td>

                  {/* Status */}
                  <td className="py-3.5 px-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DCFCE7] text-emerald-700 text-[11px] font-bold">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      {student.status}
                    </span>
                  </td>

                  {/* Tombol Lihat Detail */}
                  <td className="py-3.5 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => setSelectedStudent(student)}
                      className="px-3.5 py-1.5 rounded-full border border-[#DDD6FE] text-[#6B4DF6] hover:bg-[#EDE9FE]/60 text-[11px] font-bold inline-flex items-center gap-1 transition cursor-pointer whitespace-nowrap"
                    >
                      <span>Lihat Detail</span>
                      <span>→</span>
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mt-6 pt-4 border-t border-slate-100 text-xs text-slate-500 font-medium">
        <span>Menampilkan 1–{filteredData.length} dari 12.530 data</span>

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
            className="w-8 h-7 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-600 font-bold cursor-pointer"
          >
            250
          </button>
          <button
            type="button"
            className="w-7 h-7 rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-50 text-slate-600 cursor-pointer"
          >
            &rsaquo;
          </button>
        </div>
      </div>

      {/* Modal Detail Pencapaian Siswa */}
      {selectedStudent && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-md p-6 shadow-2xl border border-slate-100">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-base font-extrabold text-[#1E1B4B]">
                Detail Pencapaian Siswa
              </h4>
              <button
                type="button"
                onClick={() => setSelectedStudent(null)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center text-xs font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-[#FAF9FF] mb-4">
              <div
                className={`w-12 h-12 rounded-full ${selectedStudent.avatarBg} ${selectedStudent.avatarText} flex items-center justify-center font-extrabold text-base`}
              >
                {selectedStudent.name.charAt(0)}
              </div>
              <div>
                <p className="text-sm font-extrabold text-slate-800">
                  {selectedStudent.name}
                </p>
                <p className="text-xs font-semibold text-slate-500">
                  Peringkat #{selectedStudent.rank} • Kelas{" "}
                  {selectedStudent.classroom}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs mb-5">
              <div className="p-3 rounded-2xl bg-amber-50/80 border border-amber-100">
                <p className="text-slate-500 font-semibold">Total Poin</p>
                <p className="text-base font-extrabold text-amber-700 mt-0.5">
                  ★ {selectedStudent.points.toLocaleString("id-ID")}
                </p>
              </div>
              <div className="p-3 rounded-2xl bg-indigo-50/80 border border-indigo-100">
                <p className="text-slate-500 font-semibold">Misi Selesai</p>
                <p className="text-base font-extrabold text-[#5B3DF5] mt-0.5">
                  {selectedStudent.completedChallenges} Misi
                </p>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedStudent(null)}
                className="px-5 py-2 rounded-xl bg-[#6B4DF6] text-white text-xs font-bold cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}