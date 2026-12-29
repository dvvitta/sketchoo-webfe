"use client";

import { Plus_Jakarta_Sans } from "next/font/google";
import { usePortalAuthGuard } from "@/lib/auth";
import SuperAdminSidebar from "../dashboard/_components/SuperAdminSidebar";
import SuperAdminHeader from "../dashboard/_components/SuperAdminHeader";
import LeaderboardPodium from "./_components/LeaderboardPodium";
import LeaderboardStats from "./_components/LeaderboardStats";
import LeaderboardTable from "./_components/LeaderboardTable";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export default function SuperAdminLeaderboardPage() {
  const { isAuthorized } = usePortalAuthGuard("superadmin");

  if (!isAuthorized) {
    return null;
  }

  return (
    <div className={`flex min-h-screen bg-[#F5F3FF] ${jakarta.className}`}>
      {/* Sidebar Kiri */}
      <SuperAdminSidebar />

      {/* Konten Utama */}
      <main className="flex-1 p-6 sm:p-8 overflow-y-auto">
        <SuperAdminHeader />

        {/* Baris Atas: Podium Leaderboard Keseluruhan (Kiri) & Statistik Leaderboard (Kanan) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
          <div className="lg:col-span-7">
            <LeaderboardPodium />
          </div>
          <div className="lg:col-span-5">
            <LeaderboardStats />
          </div>
        </div>

        {/* Bagian Bawah: Tabel Peringkat Siswa */}
        <div className="bg-white rounded-[2rem] p-6 sm:p-7 border border-slate-100 shadow-2xs">
          <LeaderboardTable />
        </div>
      </main>
    </div>
  );
}