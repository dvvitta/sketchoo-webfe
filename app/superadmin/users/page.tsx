"use client";

import { useState } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import SuperAdminSidebar from "../dashboard/_components/SuperAdminSidebar";
import SuperAdminHeader from "../dashboard/_components/SuperAdminHeader";
import UserStatCards from "./_components/UserStatCards";
import UserTable, { UserRowItem } from "./_components/UserTable";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const defaultUsers: UserRowItem[] = [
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

export default function SuperAdminUsersPage() {
  const [users, setUsers] = useState<UserRowItem[]>(defaultUsers);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newRole, setNewRole] = useState<"Guru" | "Siswa">("Guru");
  const [newClass, setNewClass] = useState("TK A");

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newEmail.trim()) return;

    const created: UserRowItem = {
      id: `USR-00${users.length + 1}`,
      name: newName.trim(),
      email: newEmail.trim(),
      role: newRole,
      classroom: newClass,
      status: "Aktif",
      registeredAt: "Hari Ini",
      avatarBg: newRole === "Guru" ? "bg-indigo-100" : "bg-emerald-100",
      avatarText: newRole === "Guru" ? "text-indigo-800" : "text-emerald-800",
    };

    setUsers([created, ...users]);
    setNewName("");
    setNewEmail("");
    setIsModalOpen(false);
  };

  const handleDeleteUser = (id: string) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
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
          {/* Header Section + Tombol Tambah User */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-100">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-[#EDE9FE] text-[#6B4DF6] flex items-center justify-center shrink-0">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
                </svg>
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-extrabold text-[#1E1B4B]">
                  Kelola User
                </h2>
                <p className="text-xs font-medium text-slate-400 mt-0.5">
                  Lihat, tambah, dan kelola semua pengguna di aplikasi SKETCHOO
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="bg-gradient-to-r from-[#6B4DF6] to-[#7E57FA] hover:from-[#5A38F5] hover:to-[#7046FA] text-white text-xs sm:text-sm font-bold px-5 py-3 rounded-full flex items-center justify-center gap-2 shadow-md shadow-indigo-300/40 transition-all hover:scale-[1.01] active:scale-95 cursor-pointer self-start sm:self-center"
            >
              <span className="text-base leading-none">+</span>
              <span>Tambah User</span>
            </button>
          </div>

          {/* 4 Kartu Ringkasan User */}
          <UserStatCards />

          {/* Tabel & Filter Pengguna */}
          <UserTable users={users} onDeleteUser={handleDeleteUser} />
        </div>
      </main>

      {/* Modal Tambah User Baru (Akun Admin Guru / Siswa) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-md p-6 sm:p-7 shadow-2xl border border-slate-100">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-extrabold text-[#1E1B4B]">
                Tambah Pengguna Baru
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center text-sm font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddUser} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Contoh: Bu Siti Rahma"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F8F7FE] border border-slate-200 text-xs font-semibold text-slate-800 focus:bg-white focus:outline-none focus:border-[#6B4DF6]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">
                  Email Akun
                </label>
                <input
                  type="email"
                  required
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  placeholder="nama@sekolah.sch.id"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F8F7FE] border border-slate-200 text-xs font-semibold text-slate-800 focus:bg-white focus:outline-none focus:border-[#6B4DF6]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">
                    Peran Akun
                  </label>
                  <select
                    value={newRole}
                    onChange={(e) =>
                      setNewRole(e.target.value as "Guru" | "Siswa")
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F7FE] border border-slate-200 text-xs font-semibold text-slate-800 focus:bg-white focus:outline-none focus:border-[#6B4DF6]"
                  >
                    <option value="Guru">Guru (Admin)</option>
                    <option value="Siswa">Siswa</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">
                    Kelas
                  </label>
                  <select
                    value={newClass}
                    onChange={(e) => setNewClass(e.target.value)}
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
                  Simpan User
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}