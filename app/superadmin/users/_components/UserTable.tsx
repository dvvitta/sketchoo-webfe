"use client";

import { useState } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export interface UserRowItem {
  id: string;
  name: string;
  email: string;
  role: "Siswa" | "Guru" | "Superadmin";
  classroom: string;
  status: "Aktif" | "Nonaktif";
  registeredAt: string;
  avatarBg: string;
  avatarText: string;
}

const initialUsers: UserRowItem[] = [
  {
    id: "USR-001",
    name: "Andi Pratama",
    email: "andi.pratama@email.com",
    role: "Siswa",
    classroom: "TK A",
    status: "Aktif",
    registeredAt: "28 Apr 2025",
    avatarBg: "bg-amber-100",
    avatarText: "text-amber-800",
  },
  {
    id: "USR-002",
    name: "Siti Aisyah",
    email: "siti.aisyah@email.com",
    role: "Siswa",
    classroom: "TK B",
    status: "Aktif",
    registeredAt: "27 Apr 2025",
    avatarBg: "bg-rose-100",
    avatarText: "text-rose-800",
  },
  {
    id: "USR-003",
    name: "Budi Santoso",
    email: "budi.santoso@email.com",
    role: "Guru",
    classroom: "TK A",
    status: "Aktif",
    registeredAt: "26 Apr 2025",
    avatarBg: "bg-teal-100",
    avatarText: "text-teal-800",
  },
  {
    id: "USR-004",
    name: "Dewi Lestari",
    email: "dewi.lestari@email.com",
    role: "Guru",
    classroom: "TK B",
    status: "Aktif",
    registeredAt: "25 Apr 2025",
    avatarBg: "bg-purple-100",
    avatarText: "text-purple-800",
  },
  {
    id: "USR-005",
    name: "Raka Setiawan",
    email: "raka.setiawan@email.com",
    role: "Siswa",
    classroom: "TK C",
    status: "Aktif",
    registeredAt: "24 Apr 2025",
    avatarBg: "bg-sky-100",
    avatarText: "text-sky-800",
  },
];

interface UserTableProps {
  users?: UserRowItem[];
  onDeleteUser?: (id: string) => void;
}

export default function UserTable({
  users = initialUsers,
  onDeleteUser,
}: UserTableProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("Semua Peran");
  const [statusFilter, setStatusFilter] = useState("Semua Status");
  const [classFilter, setClassFilter] = useState("Semua Kelas");
  const [dateFilter, setDateFilter] = useState("Rentang Tanggal");

  const filteredUsers = users.filter((u) => {
    const matchesSearch =
      u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.id.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesRole =
      roleFilter === "Semua Peran" || u.role === roleFilter;
    const matchesStatus =
      statusFilter === "Semua Status" || u.status === statusFilter;
    const matchesClass =
      classFilter === "Semua Kelas" || u.classroom === classFilter;

    return matchesSearch && matchesRole && matchesStatus && matchesClass;
  });

  return (
    <div className={jakarta.className}>
      {/* Bar Pencarian & Filter */}
      <div className="flex flex-wrap items-center gap-3 mb-5">
        {/* Input Pencarian */}
        <div className="relative flex-1 min-w-[220px]">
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
            placeholder="Cari nama, email, atau ID..."
            className="w-full pl-10 pr-4 py-2.5 rounded-full bg-[#F8F9FD] border border-slate-200/80 text-xs text-slate-800 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#6B4DF6] transition font-medium"
          />
        </div>

        {/* Filter Peran */}
        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="px-4 py-2.5 rounded-full bg-[#F8F9FD] border border-slate-200/80 text-xs font-semibold text-slate-600 focus:outline-none focus:border-[#6B4DF6] cursor-pointer"
        >
          <option value="Semua Peran">Semua Peran</option>
          <option value="Siswa">Siswa</option>
          <option value="Guru">Guru</option>
          <option value="Superadmin">Superadmin</option>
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

        {/* Filter Kelas */}
        <select
          value={classFilter}
          onChange={(e) => setClassFilter(e.target.value)}
          className="px-4 py-2.5 rounded-full bg-[#F8F9FD] border border-slate-200/80 text-xs font-semibold text-slate-600 focus:outline-none focus:border-[#6B4DF6] cursor-pointer"
        >
          <option value="Semua Kelas">Semua Kelas</option>
          <option value="TK A">TK A</option>
          <option value="TK B">TK B</option>
          <option value="TK C">TK C</option>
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
            <option value="Hari Ini">Hari Ini</option>
            <option value="7 Hari Terakhir">7 Hari Terakhir</option>
            <option value="30 Hari Terakhir">30 Hari Terakhir</option>
          </select>
        </div>
      </div>

      {/* Tabel Data Pengguna */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="bg-[#F4F3FF] text-[#4C3D99] font-extrabold">
              <th className="py-3.5 px-4 rounded-l-2xl w-12">No</th>
              <th className="py-3.5 px-4">Nama Pengguna</th>
              <th className="py-3.5 px-4">Email</th>
              <th className="py-3.5 px-4">Peran</th>
              <th className="py-3.5 px-4">Kelas</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 px-4">Terdaftar Pada</th>
              <th className="py-3.5 px-4 text-center rounded-r-2xl">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-semibold text-slate-700">
            {filteredUsers.length === 0 ? (
              <tr>
                <td
                  colSpan={8}
                  className="py-10 text-center text-slate-400 font-medium"
                >
                  Tidak ada data pengguna yang sesuai filter.
                </td>
              </tr>
            ) : (
              filteredUsers.map((user, idx) => (
                <tr
                  key={user.id}
                  className="hover:bg-[#FAF9FF] transition-colors"
                >
                  <td className="py-3.5 px-4 text-slate-500 font-bold">
                    {idx + 1}
                  </td>

                  {/* Nama & Avatar */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 rounded-full ${user.avatarBg} ${user.avatarText} flex items-center justify-center font-extrabold text-xs shrink-0 border border-white shadow-2xs`}
                      >
                        {user.name.charAt(0)}
                      </div>
                      <span className="font-extrabold text-slate-800 whitespace-nowrap">
                        {user.name}
                      </span>
                    </div>
                  </td>

                  {/* Email */}
                  <td className="py-3.5 px-4 text-slate-500">{user.email}</td>

                  {/* Peran Badge */}
                  <td className="py-3.5 px-4">
                    {user.role === "Siswa" ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E0F2FE] text-[#0284C7] text-[11px] font-bold">
                        <svg
                          className="w-3.5 h-3.5"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3z" />
                        </svg>
                        Siswa
                      </span>
                    ) : user.role === "Guru" ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EDE9FE] text-[#6D28D9] text-[11px] font-bold">
                        <svg
                          className="w-3.5 h-3.5"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                        </svg>
                        Guru
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FEF3C7] text-[#D97706] text-[11px] font-bold">
                        Superadmin
                      </span>
                    )}
                  </td>

                  {/* Kelas */}
                  <td className="py-3.5 px-4 font-bold text-slate-700">
                    {user.classroom}
                  </td>

                  {/* Status Badge */}
                  <td className="py-3.5 px-4">
                    {user.status === "Aktif" ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DCFCE7] text-emerald-700 text-[11px] font-bold">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        Aktif
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-500 text-[11px] font-bold">
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                        Nonaktif
                      </span>
                    )}
                  </td>

                  {/* Terdaftar Pada */}
                  <td className="py-3.5 px-4 text-slate-500 whitespace-nowrap">
                    {user.registeredAt}
                  </td>

                  {/* Tombol Aksi */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center justify-center gap-1.5">
                      {/* Lihat Detail */}
                      <button
                        type="button"
                        title="Lihat Detail"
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

                      {/* Edit User */}
                      <button
                        type="button"
                        title="Edit User"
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

                      {/* Hapus User */}
                      <button
                        type="button"
                        onClick={() => onDeleteUser?.(user.id)}
                        title="Hapus User"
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
        <span>Menampilkan 1–{filteredUsers.length} dari 12.883 data</span>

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
            258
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